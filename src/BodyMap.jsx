import {
  Component,
  Suspense,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Bvh,
  Center,
  OrbitControls,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import { AnatomyModel } from "open-anatomy-3d-react";
import { ANATOMY_BY_KEY } from "open-anatomy-3d";
import {
  Box3,
  MathUtils,
  MeshStandardMaterial,
  Plane,
  Raycaster,
  Spherical,
  TOUCH,
  Vector2,
  Vector3,
} from "three";
import maleUrl from "open-anatomy-3d/models/anatomy-male.glb?url";
import femaleUrl from "open-anatomy-3d/models/anatomy-female.glb?url";
import { Icon } from "./Icon.jsx";
import { nameFor } from "./anatomy.js";

const MODEL_URLS = { male: maleUrl, female: femaleUrl };
const TARGET = new Vector3(0, 0.91, 0);
const ZOOM_TOUCHES = { TWO: TOUCH.DOLLY_PAN };

class ViewerBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="viewer-error" role="alert">
        <Icon name="body" />
        <p>نمایش مدل سه‌بعدی ممکن نشد.</p>
        <span>مرورگر باید از WebGL پشتیبانی کند.</span>
        <button type="button" onClick={() => window.location.reload()}>
          تلاش دوباره
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}

function LoadingState() {
  const { progress } = useProgress();
  return (
    <div className="model-loading" role="status">
      <span className="loading-spinner" />
      <p>در حال آماده‌سازی بدن</p>
      <span>{Math.round(progress).toLocaleString("fa-IR")}٪</span>
    </div>
  );
}

function fitCamera(controls, aspect, model) {
  if (!controls || !Number.isFinite(aspect) || aspect <= 0) return;
  const box = model ? new Box3().setFromObject(model) : null;
  const size = box?.getSize(new Vector3()) || new Vector3(1.16, 1.89, 0.3);
  const center = box?.getCenter(new Vector3()) || TARGET;
  const distance =
    (Math.max(size.y, size.x / aspect) /
      (2 * Math.tan(MathUtils.degToRad(15)))) *
      1.055 +
    size.z / 2;
  controls.target.copy(center);
  controls.object.position.set(center.x, center.y, center.z + distance);
  controls.update();
}

function CameraFit({ controlsRef, modelRef, sex, onReady }) {
  const { size, camera, invalidate } = useThree();
  useLayoutEffect(() => {
    if (!size.width || !size.height) return;
    camera.aspect = size.width / size.height;
    fitCamera(controlsRef.current, size.width / size.height, modelRef.current);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, controlsRef, modelRef, size.width, size.height, sex, invalidate]);
  useEffect(() => {
    onReady();
  }, [onReady]);
  return null;
}

function TouchZoomAnchor({ controlsRef, modelRef }) {
  const { gl, invalidate } = useThree();
  const followTouchRef = useRef(null);

  // OrbitControls updates at -1. Correct its center-based pinch before rendering.
  useFrame(() => followTouchRef.current?.(), -0.5);

  useEffect(() => {
    const element = gl.domElement;
    const document = element.ownerDocument;
    const pointers = new Map();
    const raycaster = new Raycaster();
    const pointer = new Vector2();
    const plane = new Plane();
    const normal = new Vector3();
    const anchor = new Vector3();
    const intersection = new Vector3();
    const offset = new Vector3();
    let pinching = false;

    function updateRay(controls) {
      controls.object.updateMatrixWorld();
      raycaster.setFromCamera(pointer, controls.object);
    }

    function beginPinch() {
      const controls = controlsRef.current;
      pinching = false;
      if (pointers.size !== 2 || !controls?.enabled) return;
      const [first, second] = [...pointers.values()];
      const bounds = element.getBoundingClientRect();
      // Keep the initial pinch point fixed; finger movement must not pan the view.
      pointer.set(
        ((first.x + second.x) / 2 - bounds.left) / bounds.width * 2 - 1,
        -((first.y + second.y) / 2 - bounds.top) / bounds.height * 2 + 1,
      );
      updateRay(controls);
      const meshes = [];
      modelRef.current?.traverseVisible((object) => {
        if (object.isMesh) meshes.push(object);
      });
      const hit = raycaster.intersectObjects(meshes, false)[0];
      controls.object.getWorldDirection(normal);
      plane.setFromNormalAndCoplanarPoint(normal, hit?.point || controls.target);
      pinching = raycaster.ray.intersectPlane(plane, anchor) !== null;
    }

    function followTouch() {
      const controls = controlsRef.current;
      if (!pinching || pointers.size !== 2 || !controls?.enabled) return;
      updateRay(controls);
      if (!raycaster.ray.intersectPlane(plane, intersection)) return;
      offset.subVectors(anchor, intersection);
      controls.object.position.add(offset);
      controls.target.add(offset);
      controls.object.updateMatrixWorld();
    }

    function pointerDown(event) {
      if (event.pointerType !== "touch") return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      beginPinch();
    }

    function pointerMove(event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinching) invalidate();
    }

    function pointerUp(event) {
      if (!pointers.has(event.pointerId)) return;
      followTouch();
      pointers.delete(event.pointerId);
      beginPinch();
      invalidate();
    }

    function clearPointers() {
      pointers.clear();
      pinching = false;
    }

    followTouchRef.current = followTouch;
    element.addEventListener("pointerdown", pointerDown, true);
    document.addEventListener("pointermove", pointerMove, true);
    document.addEventListener("pointerup", pointerUp, true);
    document.addEventListener("pointercancel", pointerUp, true);
    document.defaultView.addEventListener("blur", clearPointers);
    return () => {
      followTouchRef.current = null;
      element.removeEventListener("pointerdown", pointerDown, true);
      document.removeEventListener("pointermove", pointerMove, true);
      document.removeEventListener("pointerup", pointerUp, true);
      document.removeEventListener("pointercancel", pointerUp, true);
      document.defaultView.removeEventListener("blur", clearPointers);
    };
  }, [controlsRef, modelRef, gl, invalidate]);

  return null;
}

export const BodyMap = forwardRef(function BodyMap(
  { sex, layers, highlightedKey, labelsVisible, onSelect },
  ref,
) {
  const controlsRef = useRef(null);
  const modelRef = useRef(null);
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [loadedSex, setLoadedSex] = useState(null);
  const highlightedKeys = useMemo(
    () => new Set(highlightedKey ? [highlightedKey] : []),
    [highlightedKey],
  );
  const onReady = useMemo(() => () => setLoadedSex(sex), [sex]);
  useEffect(() => {
    setHovered(null);
  }, [sex, labelsVisible]);
  useImperativeHandle(
    ref,
    () => ({
      rotate(direction) {
        const controls = controlsRef.current;
        if (!controls) return;
        const spherical = new Spherical().setFromVector3(
          controls.object.position.clone().sub(controls.target),
        );
        spherical.theta += (direction * Math.PI) / 4;
        controls.object.position
          .copy(controls.target)
          .add(new Vector3().setFromSpherical(spherical));
        controls.update();
      },
      moveVertical(direction) {
        const controls = controlsRef.current;
        if (!controls) return;
        const camera = controls.object;
        const step = controls.getDistance() * 2 *
          Math.tan(MathUtils.degToRad(camera.fov / 2)) * 0.14;
        const bounds = modelRef.current && new Box3().setFromObject(modelRef.current);
        const nextY = controls.target.y + direction * step;
        const targetY = bounds && !bounds.isEmpty()
          ? MathUtils.clamp(nextY, bounds.min.y, bounds.max.y)
          : nextY;
        camera.position.y += targetY - controls.target.y;
        controls.target.y = targetY;
        controls.update();
      },
      zoom(factor) {
        const controls = controlsRef.current;
        if (!controls) return;
        const offset = controls.object.position.clone().sub(controls.target);
        const distance = MathUtils.clamp(offset.length() * factor, 0.5, 7);
        controls.object.position
          .copy(controls.target)
          .add(offset.setLength(distance));
        controls.update();
      },
      reset() {
        const bounds = containerRef.current?.getBoundingClientRect();
        fitCamera(
          controlsRef.current,
          bounds ? bounds.width / bounds.height : 0.75,
          modelRef.current,
        );
        setHovered(null);
      },
    }),
    [],
  );
  return (
    <ViewerBoundary>
      <div
        className={`anatomy-canvas${hovered ? " has-hover" : ""}`}
        ref={containerRef}
      >
        <Canvas
          camera={{ position: [0, 0.935, 3.65], fov: 30, near: 0.01, far: 50 }}
          dpr={[1, 1.5]}
          frameloop="demand"
          gl={{ antialias: true, alpha: true }}
          fallback={
            <p className="webgl-fallback">
              برای مشاهده بدن، از مرورگری با پشتیبانی WebGL استفاده کنید.
            </p>
          }
          onPointerMissed={() => setHovered(null)}
        >
          <SceneLights />
          <OrbitControls
            ref={controlsRef}
            makeDefault
            target={TARGET}
            enableDamping
            dampingFactor={0.12}
            rotateSpeed={0.65}
            touches={ZOOM_TOUCHES}
            zoomToCursor
            minDistance={0.5}
            maxDistance={7}
            minPolarAngle={Math.PI * 0.08}
            maxPolarAngle={Math.PI * 0.92}
            enablePan={false}
          />
          <TouchZoomAnchor controlsRef={controlsRef} modelRef={modelRef} />
          <Suspense fallback={null}>
            <group ref={modelRef}>
              <Bvh firstHitOnly={false}>
                <AnatomyModel
                  key={sex}
                  sex={sex}
                  url={MODEL_URLS[sex]}
                  layers={layers}
                  highlightedKeys={highlightedKeys}
                  hoveredKey={hovered}
                  onHover={setHovered}
                  onSelect={(key) => {
                    const structure = ANATOMY_BY_KEY[key];
                    if (structure) onSelect(structure);
                  }}
                  hoverColor="#aaa7ff"
                  highlightColor="#7770ef"
                />
              </Bvh>
            </group>
            <CameraFit
              sex={sex}
              controlsRef={controlsRef}
              modelRef={modelRef}
              onReady={onReady}
            />
          </Suspense>
        </Canvas>
        {loadedSex !== sex && <LoadingState />}
        {labelsVisible && hovered && ANATOMY_BY_KEY[hovered] && (
          <div className="hover-label">
            {nameFor(ANATOMY_BY_KEY[hovered])}
            <span>برای آشنایی بیشتر بزنید</span>
          </div>
        )}
      </div>
    </ViewerBoundary>
  );
});

function SceneLights() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#a9a2a0", 1.5]} />
      <directionalLight position={[2, 4, 3]} intensity={2.2} />
      <directionalLight position={[-3, 2, -2]} intensity={0.9} />
      <directionalLight position={[0, 1, -4]} intensity={0.5} />
    </>
  );
}

function IsolatedStructure({ sex, structure }) {
  const { scene } = useGLTF(MODEL_URLS[sex], false, true);
  const centerRef = useRef(null);
  const part = useMemo(() => {
    scene.updateMatrixWorld(true);
    const source = scene.getObjectByName(structure.key);
    if (!source) return null;
    const clone = source.clone(true);
    const material = new MeshStandardMaterial({
      color: structure.color,
      roughness: 0.5,
      metalness: 0,
    });
    clone.traverse((node) => {
      if (node.isMesh) node.material = material;
    });
    clone.userData.previewMaterial = material;
    if (source.parent) clone.applyMatrix4(source.parent.matrixWorld);
    return clone;
  }, [scene, structure.key, structure.color]);
  useEffect(() => () => part?.userData.previewMaterial?.dispose(), [part]);
  const jointAnchor =
    sex === "female" ? structure.anchorFemale : structure.anchor;
  return (
    <>
      <Center ref={centerRef} cacheKey={structure.key}>
        {part ? (
          <primitive object={part} dispose={null} />
        ) : jointAnchor ? (
          <JointPreview sex={sex} anchor={jointAnchor} />
        ) : null}
      </Center>
      <PreviewCameraFit objectRef={centerRef} structureKey={structure.key} />
    </>
  );
}

function PreviewCameraFit({ objectRef, structureKey }) {
  const { camera, size, controls, invalidate } = useThree();
  useLayoutEffect(() => {
    if (!objectRef.current || !size.width || !size.height) return;
    const bounds = new Box3().setFromObject(objectRef.current);
    if (bounds.isEmpty()) return;
    const dimensions = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    camera.aspect = size.width / size.height;
    const distance =
      (Math.max(dimensions.y, dimensions.x / (size.width / size.height)) /
        (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)))) *
        1.3 +
      dimensions.z / 2;
    camera.position.set(center.x, center.y, center.z + distance);
    camera.near = Math.max(distance / 100, 0.001);
    camera.far = distance * 100;
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    if (controls) {
      controls.target.copy(center);
      controls.update();
    }
    invalidate();
  }, [
    camera,
    controls,
    invalidate,
    objectRef,
    size.width,
    size.height,
    structureKey,
  ]);
  return null;
}

function JointPreview({ sex, anchor }) {
  const { scene } = useGLTF(MODEL_URLS[sex], false, true);
  const nearbyBones = useMemo(() => {
    const skeleton = scene.getObjectByName("skeleton");
    if (!skeleton) return [];
    scene.updateMatrixWorld(true);
    const point = new Vector3(...anchor);
    return skeleton.children
      .filter(
        (node) => new Box3().setFromObject(node).distanceToPoint(point) < 0.045,
      )
      .map((node) => {
        const clone = node.clone(true);
        const material = new MeshStandardMaterial({
          color: "#d9c8ac",
          roughness: 0.65,
        });
        clone.traverse((part) => {
          if (part.isMesh) part.material = material;
        });
        clone.userData.previewMaterial = material;
        clone.applyMatrix4(node.parent.matrixWorld);
        return clone;
      });
  }, [scene, anchor]);
  useEffect(
    () => () =>
      nearbyBones.forEach((bone) => bone.userData.previewMaterial.dispose()),
    [nearbyBones],
  );
  return (
    <group>
      {nearbyBones.map((bone) => (
        <primitive key={bone.uuid} object={bone} dispose={null} />
      ))}
      <mesh position={anchor}>
        <sphereGeometry args={[0.038, 32, 24]} />
        <meshStandardMaterial color="#7770ef" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export function StructurePreview({ sex, structure }) {
  return (
    <ViewerBoundary>
      <Canvas
        camera={{ position: [0, 0, 2], fov: 35 }}
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{ antialias: true, alpha: true }}
      >
        <SceneLights />
        <Suspense fallback={null}>
          <IsolatedStructure sex={sex} structure={structure} />
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          rotateSpeed={0.6}
        />
      </Canvas>
    </ViewerBoundary>
  );
}
