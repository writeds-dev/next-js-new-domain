
 const getPdfUrl = (path: string) => {
  let pdfUrl = "";

  if (path.includes('/wedding-catering-service')) {
    pdfUrl = 'https://tablacatering.com/shared/Tabla-Wedding-and-Private-Events-Packages.pdf';
  } else if (path.includes('/north-indian')) {
    pdfUrl = 'https://www.tablacatering.com/shared/NORTH+INDIAN.pdf';
  } else if (path.includes('/south-indian')) {
    pdfUrl = 'https://www.tablacatering.com/south-indian-menu.pdf';
  } else {
    pdfUrl = 'https://www.tablacatering.com/default-menu.pdf';
  }

  return pdfUrl;
};

export default getPdfUrl
