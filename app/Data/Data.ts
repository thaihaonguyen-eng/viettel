export interface Job{
    id:string;
    title:string;
    company:string;
    salary:string;
    location:string;
    deadline:string;
    avatar:string;
    industry: string;       // Ngành nghề
    employmentType: string; // Hình thức làm việc
    recruitAmount: string;  // Số lượng tuyển
     description: string[];  // Dùng mảng để sau này chạy vòng lặp hiện dấu chấm đầu dòng
     requirements: string[]; // Danh sách yêu cầu
    benefits: string[];
}
export const JobData:Job[]=[
    {
    id:'1',
    title:'Business Analyst(SQL,Database)',
    avatar: "https://i.pravatar.cc/150?u=1",
    company:'Trung Tâm dịch vụ công nghệ thông tin',
    salary:'15tr-30tr',
    location:'Tòa Thành Công,80 Dịch Vọng Hậu, Cầu Giấy,HN',
    deadline:"31-12-2023",
    industry: 'Đầu tư tài chính',
    employmentType: 'Toàn thời gian',
    recruitAmount: '10',
    description: [
      'Thiết kế kết cấu vệ tinh, cơ cấu cơ khí trên vệ tinh.',
      'Lựa chọn công nghệ chế tạo và quy trình sản xuất các cơ cấu cơ khí.'
    ],
    requirements: [
      'Tốt nghiệp đại học chính quy.',
      'Có tối thiểu 1 năm kinh nghiệm làm việc.'
    ],
    benefits: [
      'Lương thưởng hấp dẫn theo năng lực.',
      'Môi trường làm việc năng động, chuyên nghiệp.'
    ]
    },
    {
    id:'2',
    title:'Chuyên viên xuất nhập khẩu',
    avatar: "https://i.pravatar.cc/150?u=2",
    company:'Trung Tâm xuất nhập khẩu',
    salary:'15,5tr-30tr',
    location:'80 Duy Tân, Cầu Giấy,HN',
    deadline:"31-12-2023",
    industry: 'Đầu tư tài chính',
    employmentType: 'Toàn thời gian',
    recruitAmount: '10',
    description: [
      'Thiết kế kết cấu vệ tinh, cơ cấu cơ khí trên vệ tinh.',
      'Lựa chọn công nghệ chế tạo và quy trình sản xuất các cơ cấu cơ khí.'
    ],
    requirements: [
      'Tốt nghiệp đại học chính quy.',
      'Có tối thiểu 1 năm kinh nghiệm làm việc.'
    ],
    benefits: [
      'Lương thưởng hấp dẫn theo năng lực.',
      'Môi trường làm việc năng động, chuyên nghiệp.'
    ]
    },
    
]