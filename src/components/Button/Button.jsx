import styles from './Button.module.css'

function Button({ children, type = 'button', ...props }) {
  return (
    <button className={styles.button} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button
