export type Question = { q: string; options: [string, string, string, string] }; // options[0] is correct

export const themes: Record<string, Question[]> = {
  Classics: [
    { q: "Who is the villain in Sholay?", options: ["Gabbar Singh", "Mogambo", "Shakaal", "Lion"] },
    { q: "Who played Anarkali in Mughal-e-Azam?", options: ["Madhubala", "Nargis", "Meena Kumari", "Waheeda Rehman"] },
    { q: "Who directed Mother India?", options: ["Mehboob Khan", "Raj Kapoor", "Guru Dutt", "Bimal Roy"] },
    { q: "Who directed Amar Akbar Anthony?", options: ["Manmohan Desai", "Prakash Mehra", "Yash Chopra", "Ramesh Sippy"] },
    { q: "Who starred with Amitabh Bachchan in Anand?", options: ["Rajesh Khanna", "Dharmendra", "Shashi Kapoor", "Vinod Khanna"] },
  ],
  "The 90s": [
    { q: "Whom does Raj fall for in Dilwale Dulhania Le Jayenge?", options: ["Simran", "Anjali", "Pooja", "Nisha"] },
    { q: "What is the dog’s name in Hum Aapke Hain Koun..!?", options: ["Tuffy", "Moti", "Bruno", "Sheru"] },
    { q: "Who played Crime Master Gogo in Andaz Apna Apna?", options: ["Shakti Kapoor", "Paresh Rawal", "Kader Khan", "Johnny Lever"] },
    { q: "Who directed Kuch Kuch Hota Hai?", options: ["Karan Johar", "Aditya Chopra", "David Dhawan", "Subhash Ghai"] },
    { q: "Who played Bhiku Mhatre in Satya?", options: ["Manoj Bajpayee", "Saurabh Shukla", "Nana Patekar", "Irrfan Khan"] },
  ],
  "The 2000s": [
    { q: "What is the name of the village in Lagaan?", options: ["Champaner", "Ramgarh", "Malgudi", "Charanpur"] },
    { q: "Who directed Dil Chahta Hai?", options: ["Farhan Akhtar", "Zoya Akhtar", "Imtiaz Ali", "Ashutosh Gowariker"] },
    { q: "Who is Munna Bhai’s loyal sidekick?", options: ["Circuit", "Short Circuit", "Chhota Chetan", "Pappu Pager"] },
    { q: "What is Kareena Kapoor’s character called in Jab We Met?", options: ["Geet", "Naina", "Piku", "Aisha"] },
    { q: "Which sport is at the heart of Chak De! India?", options: ["Hockey", "Cricket", "Football", "Kabaddi"] },
  ],
  "Shah Rukh Special": [
    { q: "Who directed Om Shanti Om?", options: ["Farah Khan", "Karan Johar", "Rohit Shetty", "Aziz Mirza"] },
    { q: "Where does Mohan Bhargava work at the start of Swades?", options: ["NASA", "ISRO", "Google", "The United Nations"] },
    { q: "Who is the female lead in Chennai Express?", options: ["Deepika Padukone", "Anushka Sharma", "Katrina Kaif", "Priyanka Chopra"] },
    { q: "What is his character’s first name in My Name Is Khan?", options: ["Rizwan", "Kabir", "Aman", "Rahul"] },
    { q: "Who directed Jawan?", options: ["Atlee", "Siddharth Anand", "Rajkumar Hirani", "Aanand L. Rai"] },
  ],
};
