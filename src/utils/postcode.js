// 카카오(다음) 우편번호 서비스: 버튼을 누를 때 스크립트를 불러와 주소 검색창을 띄운다
const SCRIPT_URL = 'https://t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';

let loading = null;

const loadScript = () => {
  if (window.daum?.Postcode) return Promise.resolve();
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.onload = resolve;
      script.onerror = () => {
        loading = null;
        reject(new Error('주소 검색을 불러오지 못했습니다. 직접 입력해 주세요.'));
      };
      document.body.appendChild(script);
    });
  }
  return loading;
};

// onSelect({ zonecode, address }) 로 선택한 주소를 돌려준다
export const openPostcode = async (onSelect) => {
  await loadScript();
  new window.daum.Postcode({
    oncomplete: (data) => onSelect({ zonecode: data.zonecode, address: data.roadAddress || data.jibunAddress }),
  }).open();
};
