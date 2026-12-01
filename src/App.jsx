import { useEffect, useMemo, useRef, useState } from 'react'
import { ATTRIBUTION, structuresFor } from 'open-anatomy-3d'
import { BodyMap, StructurePreview } from './BodyMap.jsx'
import { Icon } from './Icon.jsx'
import { CATEGORIES_FA, LAYERS, descriptionFor, nameFor, normalizeSearch } from './anatomy.js'

const INITIAL_LAYERS = { skin: false, muscles: true, skeleton: true, joints: true, organs: true, vessels: true, nerves: true }
const NAV_ITEMS = [
  { id: 'home', label: 'خانه', icon: 'home' },
  { id: 'activity', label: 'گزارش کار', icon: 'clipboard' },
  { id: 'planner', label: 'برنامه‌ریزی', icon: 'calendar' },
  { id: 'chat', label: 'گپ آنلاین', icon: 'chat' },
  { id: 'profile', label: 'پروفایل', icon: 'profile' },
]

function readSaved(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

function useSavedState(key, initial) {
  const [value, setValue] = useState(() => readSaved(key, initial))
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Storage is optional. */ }
  }, [key, value])
  return [value, setValue]
}

export default function App() {
  const [sex, setSex] = useState('male')
  const [layers, setLayers] = useState(INITIAL_LAYERS)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [highlighted, setHighlighted] = useState(null)
  const [precise, setPrecise] = useState(false)
  const [labelsVisible, setLabelsVisible] = useState(true)
  const [activeTab, setActiveTab] = useState('home')
  const [history, setHistory] = useSavedState('anatomy-history', [])
  const [plan, setPlan] = useSavedState('anatomy-study-plan', [])
  const [profile, setProfile] = useSavedState('anatomy-profile', '')
  const [announcement, setAnnouncement] = useState('')
  const viewerRef = useRef(null)
  const searchRef = useRef(null)
  const queryRef = useRef(null)
  const structureDialog = useRef(null)
  const [activeResult, setActiveResult] = useState(-1)

  const structures = useMemo(() => structuresFor(sex), [sex])
  const results = useMemo(() => {
    const normalized = normalizeSearch(query.trim())
    if (!normalized) return []
    return structures.filter((structure) => normalizeSearch(`${nameFor(structure)} ${structure.label} ${structure.key} ${CATEGORIES_FA[structure.category]}`).includes(normalized))
      .sort((a, b) => Number(normalizeSearch(nameFor(b)) === normalized) - Number(normalizeSearch(nameFor(a)) === normalized))
  }, [query, structures])

  useEffect(() => {
    function dismiss(event) {
      if (!searchRef.current?.contains(event.target)) setSearchOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [])

  useEffect(() => {
    const dialog = structureDialog.current
    if (selected && dialog && !dialog.open) dialog.showModal()
    if (!selected && dialog?.open) dialog.close()
  }, [selected])

  function selectStructure(structure, selectedSex = sex) {
    setSelected(structure)
    setHighlighted(structure.key)
    setSearchOpen(false)
    setLayers((current) => ({ ...current, [structure.system]: true }))
    setHistory((current) => [{ key: structure.key, label: nameFor(structure), time: Date.now(), sex: selectedSex }, ...current.filter((item) => item.key !== structure.key)].slice(0, 40))
  }

  function changeSex(nextSex) {
    if (nextSex === sex) return
    setSex(nextSex)
    setSelected(null)
    setHighlighted(null)
    setSearchOpen(false)
    setActiveResult(-1)
    setAnnouncement(nextSex === 'male' ? 'مدل مرد انتخاب شد' : 'مدل زن انتخاب شد')
  }

  function submitSearch(event) {
    event.preventDefault()
    if (!query.trim()) { queryRef.current?.focus(); return }
    if (results.length) selectStructure(results[Math.max(activeResult, 0)])
    else setSearchOpen(true)
  }

  function searchKeys(event) {
    if (event.key === 'Escape') { setSearchOpen(false); setActiveResult(-1) }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setSearchOpen(true)
      setActiveResult((current) => event.key === 'ArrowDown' ? Math.min(current + 1, results.length - 1) : Math.max(current - 1, 0))
    }
  }

  const title = activeTab === 'home' ? 'آناتومی سه‌بعدی' : NAV_ITEMS.find((item) => item.id === activeTab).label

  return (
    <div className="app-shell" dir="rtl" lang="fa">
      <header className="page-header"><div className="header-inner"><h1>{title}</h1></div></header>
      <main className="anatomy-screen" hidden={activeTab !== 'home'}>
        <div className="viewer-toolbar">
          <div className="search-container" ref={searchRef}>
            <form className="body-search" onSubmit={submitSearch} role="search">
              <Icon name="search" className="search-icon" />
              <input ref={queryRef} type="search" value={query} placeholder="جستجو در بدن" aria-label="جستجو در بدن" autoComplete="off"
                role="combobox" aria-expanded={searchOpen && Boolean(query.trim())} aria-controls="structure-results" aria-autocomplete="list"
                aria-activedescendant={searchOpen && activeResult >= 0 && results[activeResult] ? `result-${results[activeResult].key}` : undefined}
                onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); setActiveResult(-1) }}
                onFocus={() => setSearchOpen(true)} onKeyDown={searchKeys} />
              <button className="search-submit" type="submit">برو</button>
            </form>
            {searchOpen && Boolean(query.trim()) && <div className="search-results" id="structure-results" role="listbox" aria-label="نتایج جستجو">
              <p className="results-caption">{results.length.toLocaleString('fa-IR')} ساختار پیدا شد</p>
              {results.map((structure, index) => <button type="button" role="option" aria-selected={activeResult === index} id={`result-${structure.key}`} key={structure.key}
                className={`search-result${activeResult === index ? ' is-active' : ''}`} onClick={() => selectStructure(structure)}>
                <span>{nameFor(structure)}<small lang="en" dir="ltr">{structure.label}</small></span><span className="result-category">{CATEGORIES_FA[structure.category]}</span>
              </button>)}
              {results.length === 0 && <p className="no-results">ساختاری پیدا نشد. نام دیگری مثل «قلب» یا «heart» را جستجو کنید.</p>}
            </div>}
          </div>
          <div className="model-toolbar">
            <div className="rotation-controls" role="group" aria-label="چرخاندن مدل">
              <button type="button" className="rotate-button" aria-label="چرخش به راست" onClick={() => viewerRef.current?.rotate(1)}><Icon name="arrow-right" /></button>
              <button type="button" className="rotate-button" aria-label="چرخش به چپ" onClick={() => viewerRef.current?.rotate(-1)}><Icon name="arrow-left" /></button>
            </div>
            <div className="vertical-controls" role="group" aria-label="جابجایی عمودی نما">
              <button type="button" className="rotate-button" aria-label="جابجایی نما به بالا" title="جابجایی نما به بالا" onClick={() => viewerRef.current?.moveVertical(1)}><Icon name="arrow-up" /></button>
              <button type="button" className="rotate-button" aria-label="جابجایی نما به پایین" title="جابجایی نما به پایین" onClick={() => viewerRef.current?.moveVertical(-1)}><Icon name="arrow-down" /></button>
            </div>
            <div className="sex-switch" role="group" aria-label="انتخاب مدل بدن">
              <button type="button" className={`sex-option${sex === 'male' ? ' is-selected' : ''}`} aria-pressed={sex === 'male'} onClick={() => changeSex('male')}><Icon name="male" /><span>مرد</span></button>
              <button type="button" className={`sex-option${sex === 'female' ? ' is-selected' : ''}`} aria-pressed={sex === 'female'} onClick={() => changeSex('female')}><Icon name="female" /><span>زن</span></button>
            </div>
          </div>
        </div>
        <section className="body-stage" aria-label={`مدل سه‌بعدی بدن ${sex === 'male' ? 'مرد' : 'زن'}`}>
          <BodyMap ref={viewerRef} sex={sex} layers={layers} highlightedKey={highlighted} labelsVisible={labelsVisible} onSelect={selectStructure} />
        </section>
        {precise && <aside id="precision-panel" className="precision-panel" aria-label="تنظیمات بررسی دقیق">
          <div className="panel-heading"><h2>لایه‌های بدن</h2><button type="button" className="panel-close" aria-label="بستن تنظیمات" onClick={() => setPrecise(false)}><Icon name="close" /></button></div>
          {LAYERS.map((layer) => <button key={layer.key} type="button" className="layer-option" aria-pressed={layers[layer.key]} onClick={() => setLayers((current) => ({ ...current, [layer.key]: !current[layer.key] }))}>
            <span>{layer.label}</span><span className={`layer-checkbox${layers[layer.key] ? ' is-checked' : ''}`}>{layers[layer.key] && <Icon name="check" />}</span>
          </button>)}
          <div className="zoom-controls">
            <button type="button" aria-label="بزرگ‌نمایی" onClick={() => viewerRef.current?.zoom(0.8)}><Icon name="plus" /></button>
            <button type="button" className="reset-view" onClick={() => { setHighlighted(null); viewerRef.current?.reset() }}>نمای کامل</button>
            <button type="button" aria-label="کوچک‌نمایی" onClick={() => viewerRef.current?.zoom(1.25)}><Icon name="minus" /></button>
          </div>
        </aside>}
        <div className="viewer-actions">
          <button type="button" className={`viewer-action${!labelsVisible ? ' action-active' : ''}`} aria-pressed={!labelsVisible} onClick={() => setLabelsVisible((current) => !current)}><Icon name={labelsVisible ? 'hide-labels' : 'show-labels'} /><span>{labelsVisible ? 'مخفی‌کردن متن' : 'نمایش متن'}</span></button>
          <button type="button" className={`viewer-action${precise ? ' action-active' : ''}`} aria-pressed={precise} aria-controls="precision-panel" onClick={() => setPrecise((current) => !current)}><Icon name="expand" /><span>بررسی دقیق</span></button>
        </div>
      </main>
      {activeTab !== 'home' && <AuxiliaryPage tab={activeTab} history={history} plan={plan} setPlan={setPlan} profile={profile} setProfile={setProfile}
        onReturn={() => setActiveTab('home')} onSelect={(key, previousSex) => {
          const target = structuresFor(previousSex).find((structure) => structure.key === key)
          if (!target) return
          setSex(previousSex); setActiveTab('home'); selectStructure(target, previousSex)
        }} />}
      <dialog ref={structureDialog} className="structure-sheet" aria-labelledby="structure-title" onCancel={(event) => { event.preventDefault(); setSelected(null) }}
        onClose={(event) => { if (!event.currentTarget.open) setSelected(null) }}
        onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) setSelected(null) } }}>
        {selected && <>
          <div className="sheet-heading"><h2 id="structure-title">{nameFor(selected)}</h2><button type="button" className="sheet-close" aria-label="بستن جزئیات" onClick={() => setSelected(null)} autoFocus><Icon name="close" /></button></div>
          <div className="structure-preview" role="img" aria-label={`نمای سه‌بعدی ${nameFor(selected)}`}><StructurePreview sex={sex} structure={selected} /></div>
          <div className="structure-category"><span>{LAYERS.find((layer) => layer.key === selected.system)?.tag}</span></div>
          <p className="structure-description">{descriptionFor(selected)}</p>
          <button type="button" className="primary-button understand-button" onClick={() => setSelected(null)}>متوجه شدم</button>
        </>}
      </dialog>
      <div className="sr-only" role="status" aria-live="polite">{announcement}</div>
    </div>
  )
}

function AuxiliaryPage({ tab, history, plan, setPlan, profile, setProfile, onReturn, onSelect }) {
  const [name, setName] = useState(profile)
  const [saved, setSaved] = useState(false)
  return <main className="utility-page"><div className="utility-content">
    {tab === 'activity' && <>
      <div className="utility-intro"><Icon name="clipboard" /><h2>مسیر یادگیری شما</h2><p>ساختارهایی که بررسی کرده‌اید، اینجا ذخیره می‌شوند.</p></div>
      {history.length ? <div className="activity-list">{history.map((item) => <button type="button" key={item.key} onClick={() => onSelect(item.key, item.sex)}><span>{item.label}</span><time dateTime={new Date(item.time).toISOString()}>{new Intl.DateTimeFormat('fa-IR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(item.time)}</time><Icon name="search" /></button>)}</div>
        : <EmptyState icon="search" text="هنوز ساختاری را بررسی نکرده‌اید." onReturn={onReturn} />}
    </>}
    {tab === 'planner' && <>
      <div className="utility-intro"><Icon name="calendar" /><h2>برنامه مرور آناتومی</h2><p>هر بخش را که مرور کردید، علامت بزنید.</p></div>
      <div className="plan-progress"><span>{plan.length.toLocaleString('fa-IR')} از {LAYERS.length.toLocaleString('fa-IR')} بخش مرور شده</span><progress max={LAYERS.length} value={plan.length} /></div>
      <div className="study-list">{LAYERS.map((layer) => <label key={layer.key}><input type="checkbox" checked={plan.includes(layer.key)} onChange={() => setPlan((current) => current.includes(layer.key) ? current.filter((key) => key !== layer.key) : [...current, layer.key])} /><span>مرور {layer.label}</span><Icon name="check" /></label>)}</div>
      <button className="primary-button" type="button" onClick={onReturn}>شروع مرور بدن</button>
    </>}
    {tab === 'chat' && <><div className="utility-intro"><Icon name="chat" /><h2>گپ آنلاین</h2><p>گفتگوی آنلاین در حال حاضر در دسترس نیست.</p></div><EmptyState icon="chat" text="می‌توانید با انتخاب هر بخش از مدل، درباره آن بیشتر بدانید." onReturn={onReturn} /></>}
    {tab === 'profile' && <>
      <div className="utility-intro"><Icon name="profile" /><h2>{profile ? `سلام، ${profile}` : 'پروفایل شما'}</h2><p>اطلاعات و پیشرفت شما در همین مرورگر ذخیره می‌شود.</p></div>
      <form className="profile-form" onSubmit={(event) => { event.preventDefault(); setProfile(name.trim()); setSaved(true) }}><label htmlFor="profile-name">نام شما</label><input id="profile-name" value={name} onChange={(event) => { setName(event.target.value); setSaved(false) }} placeholder="نام خود را وارد کنید" maxLength={50} /><button className="primary-button" type="submit">{saved ? 'ذخیره شد' : 'ذخیره نام'}</button><p className="save-status" role="status">{saved ? 'نام شما ذخیره شد.' : ''}</p></form>
      <div className="attribution"><h3>درباره مدل‌های سه‌بعدی</h3><p dir="ltr" lang="en">{ATTRIBUTION}</p><a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noreferrer">Open Anatomy 3D</a></div>
    </>}
  </div></main>
}

function EmptyState({ icon, text, onReturn }) {
  return <div className="empty-state"><Icon name={icon} /><p>{text}</p><button type="button" className="primary-button" onClick={onReturn}>کاوش در بدن</button></div>
}
