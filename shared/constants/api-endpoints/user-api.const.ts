import { identity } from "rxjs";
import { environment } from "src/environments/environment";

export const UserAPI = {
    authenticateUser(): string {
        return `${environment.apiBaseUrl}/Auth/Login`;
    },

    getRooms(id?:any, type?:any, statusId?:any){
        let url = `${environment.apiBaseUrl}/Room`;

        if(id !== undefined && id !== null){
            url += `?id=${id}`;
        }
        if(type !== undefined && type !== null){
            url += (url.includes('?') ? '&' : '?') + `type=${type}`;
        }
        if(statusId !== undefined && statusId !== null){
            url += (url.includes('?') ? '&' : '?') + `&statusId=${statusId}`;
        }

        console.log(url);
        return url;
    },

    getAvailableRooms(){
        return `${environment.apiBaseUrl}/Room/GetAvailableRooms`;
    },

    addRoom(){
        return `${environment.apiBaseUrl}/Room`;
    },

    getRoomById(id:any){
        return `${environment.apiBaseUrl}/Room?id=${id}`;
    },

    updateRoom(id:any){
        return `${environment.apiBaseUrl}/Room/${id}`;
    },

    deleteRoom(id:any){
        return `${environment.apiBaseUrl}/Room?id=${id}`;
    },

    getBookings(id?:any, statusId?:any){
        let url = `${environment.apiBaseUrl}/Booking`;

        if(id !== undefined && id !== null){
            url += `?id=${id}`;
        }

        if(statusId !== undefined && statusId !== null){
            url += `?statusId=${statusId}`;
        }

        console.log(url);
        return url;
    },

    getBookingDetails(id:any){
        return `${environment.apiBaseUrl}/Booking/BookingDetails?guestId=${id}`
    },

    getBookingAmount(id:any){
        return `${environment.apiBaseUrl}/Booking/BookingAmount?id=${id}`
    },

    addBooking(){
        return `${environment.apiBaseUrl}/Booking`;
    },

    updateBooking(id:any){
        return `${environment.apiBaseUrl}/Booking/id?id=${id}`;
    },

    updateStatus(id:any,statusId:any){
        return `${environment.apiBaseUrl}/Booking/${id}/${statusId}`;
    },

    deleteBooking(id:any){
        return `${environment.apiBaseUrl}/Booking/id?id=${id}`;
    },

    getGuests(id?:any, guestName?:any){
        let url = `${environment.apiBaseUrl}/Guest`;

        if(id !== undefined && id !== null){
            url += `?id=${id}`;
        }

        if(guestName !== undefined && guestName !== null){
            url += (url.includes('?') ? '&' : '?') + `name=${guestName}`;
        }

        console.log(url);
        return url;
    },

    getGuestName(id:any){
        return `${environment.apiBaseUrl}/Guest/${id}`
    },

    getNoOfGuests(){
        return `${environment.apiBaseUrl}/Guest/GetNoOfGuests`;
    },

    addGuest(){
        return `${environment.apiBaseUrl}/Guest`;
    },

    updateGuest(id:any){
        return `${environment.apiBaseUrl}/Guest/${id}`;
    },

    deleteGuest(id:any){
        return `${environment.apiBaseUrl}/Guest/${id}`;
    },

    getEmployees(id?:any, employeeName?:any, roleId?:any){
        let url = `${environment.apiBaseUrl}/Employee`;

        if(id !== undefined && id !== null){
            url += `?id=${id}`;
        }

        if(employeeName !== undefined && employeeName !== null){
            url += (url.includes('?') ? '&' : '?') + `name=${employeeName}`;
        }

        if(roleId !== undefined && roleId !== null){
            url += (url.includes('?') ? '&' : '?') + `roleId=${roleId}`;
        }

        console.log(url);
        return url;
    },

    getEmployeeByEmail(email:any){
        return `${environment.apiBaseUrl}/Employee/GetByEmail?email=${email}`;
    },

    addEmployee(){
        return `${environment.apiBaseUrl}/Employee`;
    },

    updateEmployee(id:any){
        return `${environment.apiBaseUrl}/Employee/${id}`;
    },

    deleteEmployee(id:any){
        return `${environment.apiBaseUrl}/Employee/${id}`;
    },

    updatePassword(){
        return `${environment.apiBaseUrl}/Auth/Update`;
    }
};