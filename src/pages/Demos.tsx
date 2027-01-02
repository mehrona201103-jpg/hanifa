import { useState } from 'react'
import { Minus, Plus, ShoppingBag, CalendarDays } from 'lucide-react'
import { Watch } from '../components/Watch'
import { ProductArt } from '../components/Visuals'
import type { T } from '../translations'
const amounts = [420, 190, 280]
function Fashion({ t }: { t: T }) {
  const [counts, setCounts] = useState([0, 0, 0])
  const change = (i: number, delta: number) =>
    setCounts((prev) => prev.map((c, j) => (j === i ? Math.max(0, c + delta) : c)))
  const total = counts.reduce((s, c, i) => s + c * amounts[i], 0)
  return (
    <div className="demo-experience fashion-demo">
      <div className="demo-feature">
        <div>
          <span className="mini-label">THE EDIT / 01</span>
          <h2>{t.shopTitle}</h2>
          <p>{t.shopSub}</p>
        </div>
        <img src="/media/collection-0.webp" alt="" width={512} height={512} />
      </div>
      <div className="demo-product-grid">
        {t.productNames.map((x, i) => (
          <article key={i}>
            <ProductArt type={i} />
            <h3>{x}</h3>
            <p>{amounts[i]} TJS</p>
            <button className="button" onClick={() => change(i, 1)}>
              {t.add}
              <Plus size={15} />
            </button>
          </article>
        ))}
      </div>
      <section className="demo-cart">
        <h3>
          <ShoppingBag size={22} /> {t.cart} ({counts.reduce((a, b) => a + b, 0)})
        </h3>
        {!total ? (
          <p>{t.empty}</p>
        ) : (
          counts.map(
            (c, i) =>
              c > 0 && (
                <div className="cart-row" key={i}>
                  <span>{t.productNames[i]}</span>
                  <div>
                    <button aria-label={t.remove + ' ' + t.productNames[i]} onClick={() => change(i, -1)}>
                      <Minus size={17} />
                    </button>
                    <span>{c}</span>
                    <button aria-label={t.add + ' ' + t.productNames[i]} onClick={() => change(i, 1)}>
                      <Plus size={17} />
                    </button>
                  </div>
                </div>
              ),
          )
        )}
        <strong>
          {t.total}: {total} TJS
        </strong>
      </section>
    </div>
  )
}
function Restaurant({ t }: { t: T }) {
  const [category, setCategory] = useState(0),
    [date, setDate] = useState(''),
    [zone, setZone] = useState(0),
    [guests, setGuests] = useState('2'),
    [time, setTime] = useState('19:00'),
    [preview, setPreview] = useState(false)
  const categories = [1, 1, 2, 2, 3],
    prices = [39, 49, 85, 69, 32],
    today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  return (
    <div className="demo-experience restaurant-demo">
      <div className="demo-feature">
        <div>
          <span className="mini-label">ÉLAN / 02</span>
          <h2>{t.foodTitle}</h2>
          <p>{t.foodSub}</p>
        </div>
        <img src="/media/collection-1.webp" alt="" width={512} height={512} />
      </div>
      <div className="filter-row">
        {t.categories.map((x, i) => (
          <button key={i} aria-pressed={category === i} onClick={() => setCategory(i)}>
            {x}
          </button>
        ))}
      </div>
      <div className="menu-items">
        {t.foodNames.map(
          (x, i) =>
            (!category || categories[i] === category) && (
              <article key={i}>
                <span className="mini-dish" style={{ filter: 'hue-rotate(' + i * 25 + 'deg)' }} />
                <strong>{x}</strong>
                <span>{prices[i]} TJS</span>
              </article>
            ),
        )}
      </div>
      <form
        className="book-demo"
        onSubmit={(e) => {
          e.preventDefault()
          setPreview(true)
        }}
      >
        <h3>
          <CalendarDays size={23} /> {t.reservation}
        </h3>
        <div>
          <label>
            {t.date}
            <input
              type="date"
              min={today}
              required
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
                setPreview(false)
              }}
            />
          </label>
          <label>
            {t.time}
            <select
              value={time}
              onChange={(e) => {
                setTime(e.target.value)
                setPreview(false)
              }}
            >
              {['18:00', '19:00', '20:00', '21:00'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            {t.guests}
            <select
              value={guests}
              onChange={(e) => {
                setGuests(e.target.value)
                setPreview(false)
              }}
            >
              {['1', '2', '3', '4', '5', '6'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          {t.table}
          <select
            value={zone}
            onChange={(e) => {
              setZone(Number(e.target.value))
              setPreview(false)
            }}
          >
            {t.zones.map((z, i) => (
              <option key={z} value={i}>
                {z}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="button mt-5">
          {t.book}
        </button>
        {preview && (
          <p role="status">
            {date} · {time} · {t.zones[zone]} · {t.guests} {guests}
            <br />
            {t.reserveNote}
          </p>
        )}
      </form>
    </div>
  )
}
function Luxury({ t }: { t: T }) {
  const [finish, setFinish] = useState(0)
  return (
    <div className="demo-experience luxury-demo">
      <div className="lux-detail">
        <div>
          <span className="mini-label">NOVA / STUDIO</span>
          <h2>{t.luxTitle}</h2>
          <p>{t.luxSub}</p>
          <p>{t.details}</p>
          <h3>{t.finish}</h3>
          <div className="finishes">
            {t.finishes.map((x, i) => (
              <button type="button" key={i} onClick={() => setFinish(i)} aria-pressed={finish === i}>
                <i className={'swatch swatch-' + i} />
                {x}
              </button>
            ))}
          </div>
          <p className="demo-no-sale">{t.demoNoBuy}</p>
        </div>
        <Watch finish={finish} t={t} />
      </div>
    </div>
  )
}
export function DemoPage({ t, index }: { t: T; index: number }) {
  const p = t.projects[index]
  return (
    <main id="main" className="demo-page section">
      <a className="back-link" href="/#portfolio">
        ‹ {t.back}
      </a>
      <div className="demo-title">
        <span className="demo-badge">{t.demoLabel}</span>
        <h1>{p.name}</h1>
        <p>{p.desc}</p>
        <div className="tech-tags">
          {p.tech.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </div>
      <aside className="demo-warning">{t.demoNotice}</aside>
      {index === 0 ? <Fashion t={t} /> : index === 1 ? <Restaurant t={t} /> : <Luxury t={t} />}
    </main>
  )
}
