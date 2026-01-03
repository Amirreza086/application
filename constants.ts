import { PopularLocation, Category, User } from './types';

export const USER_DATA: User = {
  name: "علی",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8uJ5wfeT7yKwt1zAlOkilRIXfDDdoRSW30x5Q7oCNcrROs9jzfzAy4_KHlnhNw9E0NfkI_CC9OPRJcMu5W6XoQZHDAbYtFM4yEn7bFl40TS7nE-8y3WRdbspzzcDbsm4QXU8ueLeQuvqcCXUSkied4XBH13fJnEmFAwB1sWrnNA7AxogvUYo2ePqR0dTyehLL76_eBFVDTDiIOYXmS6QetOACj21x-TAA3_BveV_g-54ltkGF83MRhbVu0dVaNA0JdJKp43hUqQ"
};

export const POPULAR_LOCATIONS: PopularLocation[] = [
  {
    id: 1,
    title: "جنگل فندق‌لو",
    distance: "۱۰ کیلومتری نمین",
    rating: 4.8,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnWHtvL5iDQPeWUKr0-qbTVpmRV44IrHa7mIcXtMqc0ZIbulqyI4zrtDY8caoNqbEL7ey0EmgEXEoE58GI52x7xowAGfkVuxOm-6u7Nh8RrxW_jj5HRFMS9FQujDx7U9BcdADI2l71KzZr96fkBMFgt6OdwWxYUYvBgyQdH04qisEntGzpG9AbMNFzKTJOlb6qiQz4pvXJ4MC9Fpyfbikcoh3FCEyd7DdONbwukstN-0pHtlR9YSo9ZVGLwmH8WMJIdslGzXpkoA"
  },
  {
    id: 2,
    title: "گردنه حیران",
    distance: "مسیر نمین-آستارا",
    rating: 4.9,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUO8jZs-awqM-wyxCrH1jvAWU_bbBeTu4JeiCu9I9ALHtJQE5ldk20SIlNz0Bpu_8hSVWpnBR5qIrWvmbMssA14zPFSMOSgjayPowoX3vbzuN7jYm6BZqy7VdlpkbwmwPQlh3_buV8U0IvbnNGVqpTM3h3dgozHaHKqmXsTad8kJ4mNs-mZ4XdWpDpWPQdh2WLcVJiTPBndIpPlGEROhdXMu3ZVt2xBrV0fpdaaH5Gech-OC4coWuZesl5haPO7QYeprQaK1xyPA"
  },
  {
    id: 3,
    title: "دریاچه شورابیل",
    distance: "جنوب غربی نمین",
    rating: 4.5,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAohXb1MGjiIwNI9m6fRul2iVszufHnxmsj_jYRzHEMBRVgVbqkbimytkQH9pg_3BHOjNHyH96rY018ecLhKYt82GLI3yPO3vsPJ6C_kYsyUYDYbhFp1zzdVXjTODuMMv4YwGDakb9UQvnjpj2UbMbBfsVAYRYohzQGyJKxj0HcVEjNHHf3t1DCSEuEiCIEazf3BJTiA6Pin6wZJ1RAVmnSgW_Udd-h9FZvuPUpVIhUhQpDiKokwqMHnHALYdQ_9vcOx7xO2LjkNA"
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 1,
    title: "طبیعت‌گردی",
    subtitle: "۱۲ مکان دیدنی",
    icon: "forest",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA43GHcIa6G_eDdkx8QY0vFqd4ZqM1Is_f-UfZdr01-q-RdFKsAkMTWfW7gSTdfcn58IMa_JikH9L1sA5Zfm1T8S0UE8PT_d-xc84C8laSGKKHR8ptT5N7VToXkhh7O-pP9qib0kV7TiNMaNZoW5U5KejToxoA-AzbD8RUimVzLg1eoIxCzwhpu2uiiGt7VsCYZsEBpga3IlptL8L7ffTfbfP3vyeHGvzkRNHGdVPphh4eaf7cRlMYS7Xm0hIUkBDFfZ0SYukryHg"
  },
  {
    id: 2,
    title: "اماکن تاریخی",
    subtitle: "۸ بنای تاریخی",
    icon: "castle",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuApTqJsEVoJZWQU4DEyaMKqCPxPBOk2L0jbpR8yuI1mIrZoHg8L5DIJhlZtG3Hz5ZSJBZhyqYgY7wu7_wo0s8Ez3MDKqA06ndYyF045sn2cI6K75xitiAdPEHEvMMvFWxETQ_5lMxDBmbZOfcef_jYSoIOg6Ulf-jE_ngW1b7SdkfpirHZFe8InqpH6CKHJZUxZAEeF6p35zJYMv2rBMi6Xi8bGK0mBKPNPYAJWDorGSyI9o39MtK72NVLS08AO0OJBohjIW0Zlqg"
  },
  {
    id: 3,
    title: "صنایع دستی",
    subtitle: "گلیم و جاجیم",
    icon: "palette",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWHFzwcNj4gzAdqNOzg8nH7cOZGCAA_HYDmjuJXiqAyz3F7Y0XYYxxsFCszWkP5deHqURhjpuAWXzJYVAVpgiYLj34VeQB-Q3VjO4a21eixjaZMb41H6Mv3n0WqrK4o9HykKjocz-CUwqLE4sOJYlGFLqMUfr7S-7STRMve6z2swN0KoIi8qMm4Jj9cyPQLAWtOuozv2n_UOcBpfJI3ORzKkLAfjpPKMWOJxgT-N5tGf0KFoF_BxcR4WiYN2e6eWGUc77bgiGECQ"
  },
  {
    id: 4,
    title: "غذاهای محلی",
    subtitle: "آش دوغ و عسل",
    icon: "restaurant",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeOhsUvBiZWNwIcdCWNzFFP-b98UDtSZA__uflpojTqXPKfF1sV9wksh_NqsTQ4BFjqVgmQJsqX4AFZOjjWtth6PAHQLMPRGGLu7YUbj0KNyEuH-foxGOmmSzzSRyfjCuN3kmQJkg9SuiHmPFLHEy9oAiEC_RjV9hiqNLgJSCRG-4-RBchAKn8M3pgbKmO53C1H1F1ct67bCH6Ts-RsMJrgO1v7I5dv-FMLcIeVhsPfI8Ti8-A43s8jUEmFLJ7ANty7Edtp9bXjw"
  }
];