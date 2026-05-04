import './GreetingCard.css'

export function GreetingCard({ name = 'world' }: { name?: string }) {
  return (
    <div className="greeting-card">
      <p className="greeting-card__line">
        Hello, <strong>{name}</strong>
      </p>
    </div>
  )
}
