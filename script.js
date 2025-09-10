const maleCheckbox = document.querySelector('.js-male-ckeckbox');
const femaleCheckbox = document.querySelector('.js-female-ckeckbox');
const calcualteBtn = document.querySelector('.js-calculate');
const heightFT = document.querySelector('.js-heightFT');
const heightIN = document.querySelector('.js-heightIN');
const neckFT = document.querySelector('.js-neckFT');
const neckIN = document.querySelector('.js-neckIN');
const wheistFT = document.querySelector('.js-wheistFT');
const wheistIN = document.querySelector('.js-wheistIN');
maleCheckbox.checked = true;
const result = document.querySelector('.js-result');
const calcContainer = document.querySelector('.js-inputs-container');

heightFT.value = 5;
heightIN.value = 9;
neckFT.value = 1;
neckIN.value = 2;
wheistFT.value = 2;
wheistIN.value = 4;

function checkGender(){
  if(maleCheckbox.checked){
    console.log('male');
    return true;
  } else{
    console.log('female');
    return false;
  }
}

femaleCheckbox.addEventListener('change', () => {
  maleCheckbox.checked = false;
  checkGender();
  calcContainer.innerHTML += `
  <div class="input-container js-hip-container">
      <p>Hip</p>
      <input class="js-hipFT" type="number" placeholder="feet">
      <input class="js-hipIN" type="number" placeholder="inches">
    </div>
  `;
});
maleCheckbox.addEventListener('change', () => {
    femaleCheckbox.checked = false;
    checkGender();
    document.querySelector('.js-hip-container').remove();
});

calcualteBtn.addEventListener('click', () => {
  const height = Number(heightFT.value) * 12 + Number(heightIN.value);
  const neck = Number(neckFT.value * 12) + Number(neckIN.value);
  const wheist = Number(wheistFT.value * 12) + Number(wheistIN.value);
  if(checkGender()){
    result.innerHTML = bfpMaleUSC(wheist, neck, height);
  }
  heightFT.value = null;
  heightIN.value = null;
  neckFT.value = null;
  neckIN.value = null;
  wheistFT.value = null;
  wheistIN.value = null;
});












































// Male (USC Units)
function bfpMaleUSC(abdomen, neck, height) {
  return 86.010 * Math.log10(abdomen - neck) 
    - 70.041 * Math.log10(height) 
    + 36.76;
}

// Male (SI, Metric Units)
function bfpMaleMetric(waist, neck, height) {
  return 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) 
    + 0.15456 * Math.log10(height)) - 450;
}

// Female (USC Units)
function bfpFemaleUSC(waist, hip, neck, height) {
  return 163.205 * Math.log10(waist + hip - neck) 
    - 97.684 * Math.log10(height) 
    - 78.387;
}

// Female (SI, Metric Units)
function bfpFemaleMetric(waist, hip, neck, height) {
  return 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) 
    + 0.22100 * Math.log10(height)) - 450;
}


//console.log(bfpFemaleUSC(26, 38, 12.5, 63));

//console.log(bfpMaleUSC(28, 14, 69));
