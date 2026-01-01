export const downloadBallroomMenu = (name: string, pdfUrl: string,phone:string) => {
return `
<!DOCTYPE html>
<html lang="en">
   <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tabla Ballroom</title>
   </head>
   <body style="margin: 0; padding: 0; font-family: system-ui; line-height: 1.6; color: #505050; -webkit-print-color-adjust: exact;">
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
         <tr>
            <td align="center" style="padding: 20px 0;">
               <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 20px rgba(69, 26, 3, 0.1); overflow: hidden;">
                  <tr>
                     <td style="padding: 30px 30px;">
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                           <tr>
                              <td>
                                 <div style="margin: 0 0 20px 0; font-size: 20px;"> Hi <strong style="color: #a50d12;">${name}</strong>, </div>
                                  <p style="margin: 0 0 20px 0; font-size: 16px; color: #555;">
                                     <strong>Phone:</strong> ${phone}
                                  </p
                                 <p style="margin: 0 0 20px 0; font-size: 17px;"> Thanks for your interest in <strong>Tabla Ballroom Orlando</strong>! </p>
                              </td>
                           </tr>
                        </table>
                        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 25px;">
                           <tr>
                              <td>
                                 <p style="margin: 0 0 20px 0; font-size: 16px;"> Welcome to <strong>Tabla Ballroom Orlando</strong>, one of the top-ranked event venues in Florida, just a few trips from Universal Studios. Whether you're planning a wedding, business meeting, birthday celebration, or social gathering, our newly renovated venue provides the perfect surroundings.</p>
                                 <p style="margin: 0 0 20px 0; font-size: 16px;"> Designed with a mix of modern elegance and functional layouts, Tabla Ballroom is ideal for everything from intimate parties to large banquet events. As a trusted choice for weddings and events, our venue is fully equipped to provide a complete event experience.</p>
                                 <p style="margin: 0 0 20px 0; font-size: 16px;"> At Tabla Ballroom, we offer more than just a beautiful space. Our in-house catering services feature a diverse menu, including Indian, Indo-Chinese, and Thai cuisine, making us a premier choice for multicultural events and weddings in Orlando.</p>
                                 <p style="margin: 0 0 20px 0; font-size: 16px;"> <strong>Modern Alternative to Traditional Banquet Halls:</strong> Unlike traditional venues, Tabla combines ballroom beauty with full-service functions. Whether it’s seating, lighting, stage layout, or catering, every detail is designed to meet the needs of your special event.</p>
                              </td>
                           </tr>
                        </table>
                        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 20px 0px 30px 0px;">
                           <tr>
                              <td style="text-align: center;">
                                 <a href="${pdfUrl}" style="display: inline-block; padding: 15px 40px; background-color: #a50d12; color: #fff; font-size: 18px; border-radius: 8px; font-weight: bold; text-decoration: none; text-align: center; cursor: pointer;">
                                 Your Tabla Ballroom Wedding & Event Venue Information is Ready to Download!
                                 </a>
                              </td>
                           </tr>
                        </table>
                        <table width="100%" cellpadding="0" cellspacing="0" border="0">
                           <tr>
                              <td>
                                 <p style="margin: 0 0 10px 0; font-size: 16px;">We hope you enjoy exploring the venue details!</p>
                                 <p style="margin: 0; font-size: 16px; font-weight: bold;">– The Tabla Ballroom Team</p>
                              </td>
                           </tr>
                        </table>
                     </td>
                  </tr>
                  <!-- Footer -->
                  <tr>
                     <td style="background-color: #fff7f8; padding: 20px; text-align: center;">
                        <h4 style="margin: 0 0 6px 0; font-size: 20px; font-weight: bold; color: #a50d12;">Contact
                           Information
                        </h4>
                        <p style="margin: 0 0 0px 0; font-size: 16px; color: #505050;">
                           (407) 726-4020 | <span style="text-decoration: underline;">www.tablacatering.com</span>
                           | Orlando and nearby areas
                        </p>
                     </td>
                  </tr>
               </table>
            </td>
         </tr>
      </table>
   </body>
</html>
`;
};