import store from "../store";
export function useLogin() {
  const resetError = () => {
    store.commit("auth/setErrorMessage", "");
  };
  const formatDate = (selectedDate: any) => {
    let date = new Date(selectedDate);
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    let originalDay = formatSingleDigit(day);
    let originalMOnth = formatSingleDigit(month);
    function formatSingleDigit(value: any) {
      if (value < 10) {
        return `0${value}`;
      } else {
        return value;
      }
    }
    let formatted = `${originalDay}${originalMOnth}${year}`;
    return formatted;
  };
  const keypressDatePicker = (event:any) =>{
    if (event.keyCode != 13) {
      var inp = String.fromCharCode(event.keyCode);
      if (/[0-9/]/.test(inp)) {
        return true;
      } else {
        event.preventDefault();
        return false;
      }
    }
  }
  return { resetError, formatDate, keypressDatePicker };
}
