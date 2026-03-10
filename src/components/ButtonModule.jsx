import styles from './Button.module.css'
export default function ButtonModule({text}, highlight){
    return (
        <button className={`${styles.btn} ${highlight ? styles.highlight : ''}`}>
            {text}
        </button>
    )
}