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
                                            Thank you for your interest in Tabla Catering! 🎉
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 20px;">
                                <tr>
                                    <td>
                                        <p style="margin: 0 0 20px 0; font-size: 16px;">
                                         We’re excited to share our menu options with you so you can explore our wide variety of flavors — from authentic Indian favorites to Indo-Chinese and fusion creations perfect for any occasion.
                                        </p>
                                          <p style="margin: 0 0 10px 0; font-size: 16px;"> Here’s your requested <strong>Tabla Catering Menu:</strong></p>
                                    </td>
                                </tr>
                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin: 0px 0px 20px 0px;">
                                <tr>
                                    <td style="text-align: center;">
                                        <a href="${content?.pdfUrl}"
                                            style="display: inline-block; background: linear-gradient(135deg, #a50d12 0%, #dc2626 100%); color: #ffffff; text-decoration: none; padding: 15px 40px; border-radius: 8px; font-weight: bold; font-size: 18px; box-shadow: 0 2px 10px rgba(234, 88, 12, 0.3);">
                                            Download Menu PDF
                                        </a>
                                        <small style="display: block; text-align: center; margin-top: 4px;">(or attach the PDF if you prefer)</small>
                                    </td>
                                </tr>
                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                                <p style="margin: 0 0 20px 0; font-size: 16px;">
                                        Our team specializes in customizing menus to match your event’s theme, guest preferences, and dietary needs — whether you’re planning a wedding, corporate gathering, or private party.
                                        </p>
                                          <p style="margin: 0 0 20px 0; font-size: 16px;"> If you’d like, we can also help you:</p>
                                          <div style="margin-bottom: 20px;">
                                            <p style="font-size: 16px;"><span style="width: 6px;height: 6px; background-color: #ccc;border-radius: 50%;display: inline-block;margin-right: 10px;"></span>Recommend menu pairings for your guest size and event type</p>
                                              <p style="font-size: 16px;"><span style="width: 6px;height: 6px; background-color: #ccc;border-radius: 50%;display: inline-block;margin-right: 10px;"></span>Provide a free catering consultation</p>
                                                <p style="font-size: 16px;"><span style="width: 6px;height: 6px; background-color: #ccc;border-radius: 50%;display: inline-block;margin-right: 10px;"></span>Share sample pricing packages and live-station options</p>
                                          </div>
                                           <p style="margin: 0 0 20px 0; font-size: 16px;"> Simply reply to this email or call us at <strong>+1 407-726-4020 —</strong> we’d be happy to help make your event truly unforgettable.</p>
                                           <p style=" font-size: 16px;">Looking forward to serving you,</p>
                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #fff7f8; padding: 20px; text-align: center;">
                            <h4 style="margin: 0 0 6px 0; font-size: 20px; font-weight: bold; color: #a50d12;">Tabla Catering Team</h4>
                            <p style="margin: 0 0 0px 0; font-size: 16px; color: #505050;">
                                📞 +1 407-726-4020 | <span style="text-decoration: underline;">www.tablacatering.com</span>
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