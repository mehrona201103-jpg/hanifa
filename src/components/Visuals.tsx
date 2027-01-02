export function ProductArt({ type = 0 }: { type?: number }) {
  return (
    <img
      className="product-art"
      loading="lazy"
      src={'/media/collection-' + (3 + type) + '.webp'}
      width="512"
      height="512"
      alt=""
    />
  )
}
export function PortfolioVisual({ index }: { index: number }) {
  return (
    <div className="demo-art">
      <img src={'/media/collection-' + index + '.webp'} width="512" height="512" loading="lazy" alt="" />
      <span>{['THE EDIT', 'ÉLAN', 'NOVA'][index]}</span>
    </div>
  )
}
