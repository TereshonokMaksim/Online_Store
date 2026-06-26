import styles from './order-specific-header.module.css'
import { useNavigate } from 'react-router-dom'
import { IMAGES } from '../../../shared/ui'


export function OrderSpecificHeader() {
	const navigate = useNavigate()
	return (
		<header className={styles.header}>
			<nav className={styles.nav}>
				<p className = {styles.specificOrderTitle} onClick = {() => {navigate('/catalog')}}>Продовжити покупки </p>
			</nav>
			<div className={styles.logoBlock} onClick={() => {navigate('/'); window.scrollTo(0, 0)}} >
				<img src={IMAGES.logo} alt="Logo" />
			</div>
			<div className={styles.nav}/>
		</header>
	)

}