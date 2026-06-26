import styles from "./pass-change-finish.module.css";
import {GenericModalProps} from "../generic-modal.types";
import {Button, Modal} from "../../../shared/ui/components";

export function PassChangeFinish(props: GenericModalProps) {
	const {setCurrentModal} = props;
	// PCF - Password Change Finish (PassChangeFinish)
	return (
		<Modal
			doBlurBackground={true}
			show={true}
			setVisibility={(show: boolean) => {
				setCurrentModal("none");
			}}
			className={styles.regModal}
		>
			<p className={styles.regFormHeader}>Новий пароль</p>
			<div className={styles.regFormInner}>
				<p className = {styles.innerText}>Пароль успішно змінено!</p>
				<p className = {styles.innerText}>Тепер ви можете увійти з новим паролем.</p>
			</div>
			<div className={styles.regModalBottom}>
				<div className={styles.regModalButtons}>
					<Button variant="secondary" onClick = {() => {setCurrentModal("login")}} isBgOn={true} isArrowShown={false}>
						Увійти
					</Button>
				</div>
			</div>
		</Modal>
	);
}
