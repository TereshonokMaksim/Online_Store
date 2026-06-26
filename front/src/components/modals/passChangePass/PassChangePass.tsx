import styles from "./pass-change-pass.module.css";
import {GenericModalProps} from "../generic-modal.types";
import {Button, Modal} from "../../../shared/ui/components";
import {useRef} from "react";
import {ChangePasswordForm} from "../../forms";

export function PassChangePass(props: GenericModalProps) {
	const {setCurrentModal} = props;
	// PCP - Password Change Password (PassChangePassword)
	const PCPFormRef = useRef<HTMLFormElement>(null);
	function cleanForm() {
		if (PCPFormRef && PCPFormRef.current) {
			PCPFormRef.current.reset();
		}
	}
	function successForm() {
		cleanForm();
		setCurrentModal("PCF");
	}
	return (
		<Modal
			doBlurBackground={true}
			show={true}
			setVisibility={(show: boolean) => {
				setCurrentModal("none");
			}}
			onClose={cleanForm}
			className={styles.regModal}
		>
			<p className={styles.regFormHeader}>Відновлення пароля</p>
			<div className={styles.regFormInner}>
				<ChangePasswordForm onSuccess={successForm} ref = {PCPFormRef}/>
			</div>
			<div className={styles.regModalBottom}>
				<div className={styles.regModalButtons}>
					<Button
						variant="secondary"
						onClick={() => {
							setCurrentModal("PCF");
						}}
						isBgOn={false}
						isArrowShown={false}
					>
						СКАСУВАТИ
					</Button>
					<Button variant="secondary" type="submit" form="PCPFormElement" isBgOn={true} isArrowShown={false}>
						ЗБЕРЕГТИ НОВИЙ ПАРОЛЬ
					</Button>
				</div>
			</div>
		</Modal>
	);
}
