import {UseGetFetch} from "../genericGetHook";

export type UsePasschangeEOutput = [
	(emailCode: string) => void,
	{
		isLoading: boolean;
		error: string | null;
	},
];

export function UseVerifyEmail(emailCode?: string): UsePasschangeEOutput {
	// PCV - Pass Change Verification
	const [postPCV, {error, data: dat, isLoad}] = UseGetFetch<{idCode: string}>(`users/password/${emailCode}`, {idCode: ""});
	return [postPCV, {isLoading: isLoad, error}];
}
