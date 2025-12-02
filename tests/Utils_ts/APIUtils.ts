export class APIUtils{

  apiContext : any;
  loginPayload: String;
  
  constructor(apiContext:any, loginPayload:String){
    this.apiContext = apiContext;
    this.loginPayload = loginPayload;
  }
  async getToken(){
    //login process
    const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: this.loginPayload
        })
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token);
    return token;

  }

  async createOrder(orderPayload:string){
    let response ={token:String, orderId:String};
    response.token = await this.getToken();
    //create order process
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    "Authorization": response.token,
                    "content-type": "application/json",
                },
            })
        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);
        const orderId = orderResponseJson.orders[0];

        response.orderId = orderId;
        return response;
  }
}

module.exports = {APIUtils}

























// const { expect } = require('@playwright/test');

// class ApiUtils{

//     constructor(apiContext, loginPayload){
//         this.apiContext = apiContext;
//         this.loginPayload = loginPayload;
//     }

//     async getToken(){
       
//         const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
//     {
//         data:this.loginPayload
//     })
//     // expect(loginResponse.ok()).toBeTruthy();
//     const loginResponseJson = await loginResponse.json();
//     const token = loginResponseJson.token;
//     console.log("token ",token);

//     return token;
//     }

//     async createOrder(orderPayload){
//          let response = {};
//         response.token = await this.getToken();

//         const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
//                 {
//                     data: orderPayload,
//                     headers:{
//                         'Authorization': response.token,
//                         'content-type': 'application/json'
//                     },
                    
//                 })
//                 const orderResponseJson = await orderResponse.json();
//                 const orderId = orderResponseJson.orders[0];
//                 console.log(orderId);
//                 response.orderId = orderId;
//                 return  response;
//     }
// }

// module.exports = ApiUtils;

// class APIUtils {
//   constructor(apiContext, loginPayload) {
//     this.apiContext = apiContext,
//     this.loginPayload = loginPayload;
//   }
 
//   async getToken() {
//     const loginResponse = await this.apiContext.post(
//       "https://rahulshettyacademy.com/api/ecom/auth/login",
//       {
//         data: this.loginPayload,
//       }
//     );
 
//     const loginResponseJson = await loginResponse.json();
//     let token = loginResponseJson.token;
//     console.log(token);
//     return token;
//   }
 
//   async createOrder(orderPayload) {
//     let response={};
//     response.token = await this.getToken();
//     const orderResponse = await this.apiContext.post(
//       "https://rahulshettyacademy.com/api/ecom/order/create-order",
//       {
//         data: orderPayload,
//         headers: {
//           authorization: response.token,
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     const orderResponseJson = await orderResponse.json();
//     console.log(orderResponseJson);
//     const orderId = orderResponseJson.orders[0];
//     response.orderId=orderId;
//     return response;
//   }
// }
 
// module.exports =  APIUtils ;
 
 