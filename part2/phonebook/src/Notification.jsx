const Notification = ({ type, message }) => {
  return (
    <div className={`alert theme-${type}`}>
      {message}
    </div>
  )
}

export default Notification