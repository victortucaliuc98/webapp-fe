export default function Alert({type ='success', children}) {
  return (
    <p className={`alert alert-${type}`}>{children}</p>
  )
}
