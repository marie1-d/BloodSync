const ErrorMessage = ({ message }) => {
  if (!message) return null
  return (
    <div style={{ color: 'red', padding: '1rem', border: '1px solid red', borderRadius: '4px' }}>
      {message}
    </div>
  )
}

export default ErrorMessage
