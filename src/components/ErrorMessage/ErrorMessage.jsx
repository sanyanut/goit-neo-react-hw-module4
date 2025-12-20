import css from './ErrorMessage.module.css'

const ErrorMessage = () => {
  return (
    <div className={css.error_wrapper}>
      <p className={css.error_message}>Something gone wrong...</p>
    </div>
  )
}

export default ErrorMessage