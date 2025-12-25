  const getFontFamily = (BaseFont = 'Inter', weight ) => {
  switch (weight) {
    case '100':
      return `${BaseFont}_28pt-Thin`;
    case '200':
      return `${BaseFont}_28pt-ExtraLight`;
    case '300':
      return `${BaseFont}_28pt-Light`;
    case 'normal':
    case '400':
      return `${BaseFont}_28pt-Regular`;
    case '500':
      return `${BaseFont}_28pt-Medium`;
    case '600':
      return `${BaseFont}_28pt-SemiBold`;
    case 'bold':
    case '700':
      return `${BaseFont}_28pt-Bold`;
    case '800':
      return `${BaseFont}_28pt-ExtraBold`;
    case '900':
      return `${BaseFont}_28pt-Black`;
    default:
      return `${BaseFont}_28pt-Regular`;
  }
};

export default getFontFamily;
