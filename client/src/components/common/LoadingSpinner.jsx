const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <p>{message}</p>
    </div>
  )
}

export default LoadingSpinner
