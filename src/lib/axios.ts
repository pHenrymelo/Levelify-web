import { env } from "@/env";
import axios, { type AxiosError } from "axios";

let isRefreshing = false;
let failedRequestQueue: {
	onSuccess: (access_token: string) => void;
	onFailure: (error: AxiosError) => void;
}[] = [];

export const api = axios.create({
	baseURL: env.VITE_API_URL,
	withCredentials: true,
});

if (env.VITE_ENABLE_API_DELAY) {
	api.interceptors.request.use(async (config) => {
		await new Promise((resolve) => setTimeout(resolve, 2000));

		return config;
	});
}

api.interceptors.request.use((config) => {
	const accessToken = localStorage.getItem("auth:token");
	if (accessToken) {
		config.headers.Authorization = `Bearer ${accessToken}`;
	}
	return config;
});

api.interceptors.response.use(
	(response) => {
		return response;
	},

	async (error: AxiosError<{ message: string }>) => {
		if (error.response?.status === 401) {
			if (error.config?.url?.endsWith("/users/refresh")) {
				localStorage.removeItem("auth:token");
				window.location.href = "/sign-in";
				return Promise.reject(error);
			}

			const originalRequest = error.config;
			if (!originalRequest) return Promise.reject(error);

			if (!isRefreshing) {
				isRefreshing = true;
				try {
					const response = await api.patch("/users/refresh");
					const { access_token } = response.data;

					localStorage.setItem("auth:token", access_token);

					failedRequestQueue.forEach((request) => {
						request.onSuccess(access_token);
					});
					failedRequestQueue = [];

					if (originalRequest.headers) {
						originalRequest.headers.Authorization = `Bearer ${access_token}`;
					}
					return api(originalRequest);
				} catch (refreshError) {
					failedRequestQueue.forEach((request) => {
						request.onFailure(refreshError as AxiosError);
					});
					failedRequestQueue = [];

					localStorage.removeItem("auth:token");
					window.location.href = "/sign-in";
					return Promise.reject(refreshError);
				} finally {
					isRefreshing = false;
				}
			}

			return new Promise((resolve, reject) => {
				failedRequestQueue.push({
					onSuccess: (access_token: string) => {
						if (originalRequest.headers) {
							originalRequest.headers.Authorization = `Bearer ${access_token}`;
						}
						resolve(api(originalRequest));
					},
					onFailure: (error: AxiosError) => {
						reject(error);
					},
				});
			});
		}
		return Promise.reject(error);
	},
);
