let players = [
    {
     id:1, 
     name:"Minh Trẻ",
     position:"Tiền đạo",
     age:18,
     transferValue: 85,
     weakFoot:2,
    },
    {
        id:2, 
        name:"Minh Trường",
        position:"Thủ môn",
        age:19,
        transferValue: 80,
        weakFoot:4,
    },
    {
        id:3, 
        name:"Minh Trung",
        position:"Tiền Vệ",
        age:20,
        transferValue: 90,
        weakFoot:1,
    },
    {
        id:4, 
        name:"Minh Trọng",
        position:"Hậu vệ",
        age:21,
        transferValue: 70,
        weakFoot:3,
    },
    {
        id:5, 
        name:"Minh Trí",
        position:"Tiền đạo",
        age:22,
        transferValue: 95,
        weakFoot:5,
    },
];
function showPlayers(list = players) {
    if (list.length === 0) {
        alert("Không có cầu thủ nào");
        return;
    }
    let result = "  DANH SÁCH CẦU THỦ:\n";
    list.forEach(p => {
        result += `ID: ${p.id} | ${p.name} | ${p. position} | ${p.transferValue} | ${p.weakFoot}`
    });
    
}