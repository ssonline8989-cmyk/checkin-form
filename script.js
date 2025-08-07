document.getElementById('checkinForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const result = document.getElementById('resultContainer');

  const getField = (name) => formData.get(name) || "-";

  let html = `
    <h3>ข้อมูลเช็คอิน</h3>
    <p><strong>ชื่อผู้เข้าพัก:</strong> ${getField('guestName')}</p>
    <p><strong>จองในนาม:</strong> ${getField('bookedBy')}</p>
    <p><strong>เช็คอินเวลา:</strong> ${getField('checkinTime')}</p>
    <p><strong>ห้องพักเลขที่:</strong> ${getField('roomNumber')}</p>
    <p><strong>เวลาอาหารเช้า:</strong> ${getField('breakfastTime')}</p>
    <p><strong>ยอดรวม:</strong> ${getField('totalAmount')}</p>
    <p><strong>ยอดชำระ ณ วันเช็คอิน:</strong> ${getField('paidAmount')}</p>
    <p><strong>ชำระโอน:</strong> ${getField('transferAmount')}</p>
    <p><strong>ชำระเงินสด:</strong> ${getField('cashAmount')}</p>
    <p><strong>ยอดมัดจำกุญแจ:</strong> ${getField('keyDeposit')}</p>
    <p><strong>โอนค่ามัดจำ:</strong> ${getField('depositTransfer')}</p>
    <p><strong>เงินสดค่ามัดจำ:</strong> ${getField('depositCash')}</p>
    <p><strong>หมายเหตุ:</strong> ${getField('note')}</p>
  `;

  const imageFile = formData.get('attachment');
  if (imageFile && imageFile.size > 0) {
    const imgURL = URL.createObjectURL(imageFile);
    html += `<p><strong>ภาพแนบ:</strong><br/><img src="${imgURL}" /></p>`;
  }

  result.innerHTML = html;
  result.style.display = 'block';
});
