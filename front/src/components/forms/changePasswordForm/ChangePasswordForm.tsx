import {useForm} from "react-hook-form";
import styles from "./change-password-form.module.css";
import {PCPFormProps, PCPFormFields} from "./change-password-form.types";
import {forwardRef, useEffect} from "react";
import {Input} from "../../../shared/ui";
import {UsePasschangePassword} from "../../../shared/hooks/api";
import {useUserContext} from "../../../context";

export const ChangePasswordForm = forwardRef<HTMLFormElement, PCPFormProps>((props: PCPFormProps, ref) => {
	const {codeId} = useUserContext();
	const {onSuccess} = props;
	const FORM_WIDTH = 388; //px
	const {register, formState, handleSubmit, setError} = useForm<PCPFormFields>();
	const [sendPCPReq, {isLoading, error}] = UsePasschangePassword();
	async function onPCSSubmit(data: PCPFormFields) {
		if (data.newPassword != data.passwordConfirm) {
			setError("newPassword", {message: "Паролі не збігаються!"});
		}
		if (!codeId) {
			setError("root", {message: "Ви ще не підтвердили свою електрону скриньку!"});
			return;
		}
		const res = await sendPCPReq(data.newPassword, codeId);
		if (res) {
			setError("root", {message: res.message});
			return;
		}
		onSuccess();
	}
	useEffect(() => {
		if (!error) return;
		setError("root", {message: error});
	}, [error]);
	const passwordError = formState.errors.newPassword?.message;
	const confirmPasswordError = formState.errors.passwordConfirm?.message;
	return (
		<form onSubmit={handleSubmit(onPCSSubmit)} className={styles.feedbackForm} ref={ref} id="PCPFormElement">
			<Input
				label="Пароль"
				inputType="password"
				placeholder="Введіть пароль"
				width={FORM_WIDTH}
				error={passwordError}
				registerData={register("newPassword", {
					required: {
						value: true,
						message: "Пароль обов'язковий",
					},
					maxLength: {
						value: 63,
						message: "Довжина вашого паролю повинна бути менше 63 символів.",
					},
					minLength: {
						value: 4,
						message: "Довжина вашого пароля повинна бути вище 4 символа.",
					},
				})}
			/>
			<Input
				label="Підтвердження пароля"
				inputType="password"
				placeholder="Повторіть пароль"
				width={FORM_WIDTH}
				error={confirmPasswordError}
				registerData={register("passwordConfirm", {
					required: {
						value: true,
						message: "Підтвердження паролю є обов'язкове",
					},
					maxLength: {
						value: 63,
						message: "Довжина вашого паролю повинна бути менше 63 символів.",
					},
					minLength: {
						value: 4,
						message: "Довжина вашого пароля повинна бути вище 4 символа.",
					},
				})}
			/>
		</form>
	);
});
