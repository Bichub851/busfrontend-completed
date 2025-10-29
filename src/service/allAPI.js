import commonAPI from "./commonAPI";
import BASEURL from "./serverURL";

//add buses
export const addResumeAPI = (reqBody)=>{
   return commonAPI("POST",`${BASEURL}/all-details`, reqBody)
}