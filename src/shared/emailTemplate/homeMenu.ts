export const downloadHomeMenu = (name: string, content: any) => {
    return `
  <!DOCTYPE html>
  <html lang="en">
  
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tabla Catering</title>
  </head>
  
  <body
      style="margin: 0; padding: 0; font-family: system-ui; line-height: 1.6; color: #505050; -webkit-print-color-adjust: exact;">
   
      <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
              <td align="center" style="padding: 20px 0;">
                  <table width="600" cellpadding="0" cellspacing="0" border="0"
                      style="background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 20px rgba(69, 26, 3, 0.1); overflow: hidden;">
  
                      <tr>
                          <td style="padding: 30px 30px;">
                              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                  <tr>
                                      <td>
                                          <div style="margin: 0 0 20px 0; font-size: 20px;">
                                              Hi <strong style="color: #a50d12;">${name}</strong>,
                                          </div>
                                          <p style="margin: 0 0 20px 0; font-size: 17px;">
                                              Thanks for your interest in <strong>Tabla
                                                  Catering</strong>!
                                          </p>
                                      </td>
                                  </tr>
                              </table>
  
                              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 25px;">
                                  <tr>
                                      <td>
                                          <p style="margin: 0 0 20px 0; font-size: 16px;">
                                              Attached is our <strong>Tray Order Menu</strong>
                                              featuring flavorful Indian, Indo-Chinese, and Thai dishes—perfect for any
                                              event.
                                          </p>
                                          <p style="margin: 0 0 20px 0; font-size: 16px;">
                                              ✅ <strong>Tray sizes:</strong> Small (10–15), Medium (20–25), Large (40–45)
                                          </p>
                                          <p style="margin: 0 0 20px 0; font-size: 16px;">🚚 <strong>Delivery &
                                                  Pickup:</strong> Available across Orlando and nearby areas</p>
                                          <p style="margin: 0 0 20px 0; font-size: 16px;"> Need help customizing your
                                              order? Just reply to this email or give us a call. We're here to help make
                                              your event delicious and stress-free.</p>
                                      </td>
                                  </tr>
                              </table>
  
                              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 20px 0px 30px 0px;">
                                  <tr>
                                      <td style="text-align: center;">
                                        <a href="${content?.pdfUrl}" style="display: inline-block; padding: 15px 40px; background-color: #a50d12; color: #fff; font-size: 18px; font-weight: bold; text-decoration: none; text-align: center;">
                                              Your Tabla Catering Tray Menu is Ready to Download!
                                          </a>
                                      </td>
                                  </tr>
                              </table>
  
                              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                  <tr>
                                      <td>
                                          <p style="margin: 0 0 10px 0; font-size: 16px;">Enjoy the menu!
                                          </p>
                                          <p style="margin: 0; font-size: 16px; font-weight: bold;">– The
                                              Tabla Catering Team</p>
                                      </td>
                                  </tr>
                              </table>
                          </td>
                      </tr>
  
                      <!-- Footer -->
                      <tr>
                          <td style="background-color: #fff7f8; padding: 20px; text-align: center;">
                              <h4 style="margin: 0 0 6px 0; font-size: 20px; font-weight: bold; color: #a50d12;">Contact
                                  Information</h4>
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