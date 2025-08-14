enum WeekDays {
    Monday = "Thứ hai",
    Tuesday = "Thứ ba",
    Wednesday = "Thứ tư",
    Thursday = "Thứ năm",
    Friday = "Thứ sáu",
    Saturday = "Thứ baỷ",
    Sunday = "Chủ nhật"
}

// in toan bo ra man hinh
alert('các ngày trong tuần là: ');
for (const day of Object.values(WeekDays)) {
    alert(day);
}