// Who Am I? content. Clues run from hardest to easiest; the game shows them one at a time.
export type Mystery = { title: string; aliases?: string[]; clues: [string, string, string, string, string] };

export const mysteries: Mystery[] = [
  { title: "Sholay", clues: [
    "I was released in 1975.",
    "My story unfolds around a village called Ramgarh.",
    "A retired police officer hires two small-time crooks.",
    "My heroes are Jai and Veeru.",
    "My villain is Gabbar Singh.",
  ] },
  { title: "Lagaan", clues: [
    "Ashutosh Gowariker directed me.",
    "I was nominated for the Oscar for Best Foreign Language Film.",
    "My story is set in 1893.",
    "My hero is a young farmer named Bhuvan.",
    "My villagers play cricket against the British to escape a tax.",
  ] },
  { title: "Dilwale Dulhania Le Jayenge", aliases: ["DDLJ"], clues: [
    "I was my director’s very first film.",
    "I was released in October 1995.",
    "My couple fall in love on a holiday across Europe.",
    "I ran for decades at Mumbai’s Maratha Mandir.",
    "My lovers are Raj and Simran.",
  ] },
  { title: "3 Idiots", aliases: ["Three Idiots"], clues: [
    "I was released in 2009.",
    "I’m loosely based on a Chetan Bhagat novel.",
    "My story is set at the Imperial College of Engineering.",
    "My college director is nicknamed Virus.",
    "My motto is “Aal izz well”.",
  ] },
  { title: "Dangal", clues: [
    "Nitesh Tiwari directed me.",
    "I was released in 2016.",
    "I’m based on a real family from Haryana.",
    "A strict father trains his daughters for a sport.",
    "My wrestlers are Geeta and Babita Phogat.",
  ] },
  { title: "Mughal-e-Azam", clues: [
    "I was released in 1960.",
    "K. Asif directed me.",
    "I came back to cinemas in full colour in 2004.",
    "A prince defies his father for love.",
    "My lovers are Salim and Anarkali.",
  ] },
  { title: "Andhadhun", clues: [
    "I was released in 2018.",
    "Sriram Raghavan directed me.",
    "I was filmed in Pune.",
    "Tabu plays Simi, who has a deadly secret.",
    "My hero is a pianist who seems to be blind.",
  ] },
  { title: "Queen", clues: [
    "I reached Indian cinemas in 2014.",
    "Vikas Bahl directed me.",
    "My heroine befriends Vijayalakshmi, who works at a hotel.",
    "My story travels from Delhi to Paris and Amsterdam.",
    "When her wedding is called off, Rani goes on her honeymoon alone.",
  ] },
  { title: "Zindagi Na Milegi Dobara", aliases: ["ZNMD"], clues: [
    "I was released in 2011.",
    "Zoya Akhtar directed me.",
    "My friends are Arjun, Kabir and Imran.",
    "My characters join the La Tomatina festival.",
    "I’m a bachelor road trip through Spain.",
  ] },
  { title: "Jab We Met", clues: [
    "I was released in 2007.",
    "Imtiaz Ali directed me.",
    "My hero is a heartbroken businessman named Aditya Kashyap.",
    "A missed train sets off my journey to Bhatinda.",
    "My talkative heroine is Geet.",
  ] },
  { title: "Om Shanti Om", clues: [
    "I was released in 2007.",
    "Farah Khan directed me.",
    "My hero starts out as a junior artiste in the 1970s.",
    "My love story carries on after reincarnation.",
    "Deepika Padukone made her Hindi film debut in me.",
  ] },
  { title: "Gully Boy", clues: [
    "I was released in 2019.",
    "Zoya Akhtar directed me.",
    "I’m inspired by the lives of Divine and Naezy.",
    "My hero Murad lives in Dharavi.",
    "My rap anthem is “Apna Time Aayega”.",
  ] },
];

// Extra titles for the guess list, so it doesn't give the answers away.
export const decoys = [
  "Andaz Apna Apna", "Anand", "Baazigar", "Bajrangi Bhaijaan", "Barfi!", "Black", "Chak De! India", "Chennai Express",
  "Darr", "Deewaar", "Devdas", "Dil Chahta Hai", "Dil To Pagal Hai", "Don", "Drishyam", "Gadar: Ek Prem Katha",
  "Gangs of Wasseypur", "Golmaal", "Guide", "Hera Pheri", "Hum Aapke Hain Koun..!", "Hum Dil De Chuke Sanam",
  "Jaane Tu... Ya Jaane Na", "Jawan", "Jodhaa Akbar", "Kabhi Khushi Kabhie Gham", "Kabir Singh", "Kahaani",
  "Kal Ho Naa Ho", "Karan Arjun", "Kuch Kuch Hota Hai", "Maine Pyar Kiya", "Mother India", "Mr. India",
  "Munna Bhai M.B.B.S.", "My Name Is Khan", "Padmaavat", "Pathaan", "Piku", "PK", "Raazi", "Rang De Basanti",
  "Rockstar", "Satya", "Stree", "Sultan", "Swades", "Taare Zameen Par", "Tamasha", "Veer-Zaara", "Wake Up Sid",
  "Yeh Jawaani Hai Deewani",
];
