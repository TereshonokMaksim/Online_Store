import styles from "./pass-change-start.module.css";
import {GenericModalProps} from "../generic-modal.types";
import {Button, Modal} from "../../../shared/ui/components";
import {useRef} from "react";
import {PassChangeStartForm} from "../../forms";

export function PassChangeStart(props: GenericModalProps) {
	const {setCurrentModal} = props;
	// PSS - Password Change Start (PassChangeStart)
	const PSSFormRef = useRef<HTMLFormElement>(null);
	function cleanForm() {
		if (PSSFormRef && PSSFormRef.current) {
			PSSFormRef.current.reset();
		}
	}
	function successForm() {
		cleanForm();
		setCurrentModal("PCP");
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
				<PassChangeStartForm onSuccess={successForm} ref = {PSSFormRef}/>
			</div>
			<div className={styles.regModalBottom}>
				<div className={styles.regModalButtons}>
					<Button
						variant="secondary"
						onClick={() => {
							setCurrentModal("PCP");
						}}
						isBgOn={false}
						isArrowShown={false}
					>
						СКАСУВАТИ
					</Button>
					<Button variant="secondary" type="submit" form="PCSFormElement" isBgOn={true} isArrowShown={false}>
						НАДІСЛАТИ ЛИСТ
					</Button>
				</div>
			</div>
		</Modal>
	);
}
