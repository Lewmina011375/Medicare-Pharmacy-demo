/**
 * API service - re-exports and consolidates API calls
 */
import api from './apiClient';
import * as userService from './userService';
import * as medicineService from './medicineService';
import * as orderService from './orderService';

export { default as api } from './apiClient';
export { userService, medicineService, orderService };

export default api;
