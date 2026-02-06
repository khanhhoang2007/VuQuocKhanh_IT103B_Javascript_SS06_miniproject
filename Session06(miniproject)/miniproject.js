let user = "admin";
let pass = "12345";
let count = 0;
let ok = false;

while (count < 3) {
  let u = prompt("Tài khoản:");
  let p = prompt("Mật khẩu:");

  if (u === user && p === pass) {
    ok = true;
    break;
  } else {
    count++;
    alert("Sai thông tin");
  }
}

if (!ok) {
  alert("Tài khoản đã bị khóa");
} else {
  let libraries = ["Toán", "Văn", "Anh"];
  let menu = true;

  while (menu) {
    let choose = prompt(
      "1. Nhập thêm sách\n" +
        "2. Hiển thị sách\n" +
        "3. Tìm sách\n" +
        "4. Sửa tên sách\n" +
        "5. Đảo ngược kệ sách\n" +
        "6. Nhập kho từ chi nhánh\n" +
        "7. Thoát",
    );

    if (choose == "1") {
      let input = prompt("Nhập sách (cách nhau bằng dấu phẩy):");
      let arr = input.split(",");
      libraries = libraries.concat(arr);
      console.log("Đã thêm " + arr.length + " sách");
    } else if (choose == "2") {
      for (let i = 0; i < libraries.length; i++) {
        console.log(i + 1 + ". " + libraries[i]);
      }
    } else if (choose == "3") {
      let name = prompt("Nhập tên sách:");
      let index = libraries.indexOf(name);
      if (index != -1) {
        console.log("Tìm thấy tại vị trí " + index);
      } else {
        console.log("Không tìm thấy");
      }
    } else if (choose == "4") {
      let oldName = prompt("Tên sách cần sửa:");
      let index = libraries.indexOf(oldName);
      if (index != -1) {
        let newName = prompt("Tên mới:");
        libraries[index] = newName;
        console.log("Sửa thành công");
      } else {
        console.log("Sách không tồn tại");
      }
    } else if (choose == "5") {
      libraries.reverse();
      for (let i = 0; i < libraries.length; i++) {
        console.log(i + ": " + libraries[i]);
      }
    } else if (choose == "6") {
      let other = ["Sách Kỹ Năng", "Truyện Tranh"];
      libraries = libraries.concat(other);
      console.log("Đã gộp kho sách thành công");
    } else if (choose == "7") {
      console.log("Hẹn gặp lại!");
      menu = false;
    } else {
      alert("Chọn sai");
    }
  }
}
