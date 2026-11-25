export interface CodingProfile {
  id: string;
  platform: string;
  username: string;
  url: string;
  iconKey: "github" | "leetcode" | "hackerrank" | "codechef" | "geeksforgeeks";
  focus: string;
  accentColor: string;
}

export const codingProfiles: CodingProfile[] = [
  {
    id: "github",
    platform: "GitHub",
    username: "chandanitech25-tech",
    url: "https://github.com/chandanitech25-tech",
    iconKey: "github",
    focus: "Project repositories, source code & open-source learning",
    accentColor: "#14B8A6",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    username: "chandanitech25",
    url: "https://leetcode.com/u/chandanitech25/",
    iconKey: "leetcode",
    focus: "Data Structures & Algorithms practice",
    accentColor: "#F59E0B",
  },
  {
    id: "hackerrank",
    platform: "HackerRank",
    username: "chandani_tech25",
    url: "https://www.hackerrank.com/profile/chandani_tech25",
    iconKey: "hackerrank",
    focus: "Core language & SQL problem solving",
    accentColor: "#10B981",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    username: "kindle_card_47",
    url: "https://www.codechef.com/users/kindle_card_47",
    iconKey: "codechef",
    focus: "Algorithmic thinking & timed practice",
    accentColor: "#8B5CF6",
  },
  {
    id: "geeksforgeeks",
    platform: "GeeksforGeeks",
    username: "chandanigff6",
    url: "https://www.geeksforgeeks.org/profile/chandanigff6",
    iconKey: "geeksforgeeks",
    focus: "DSA fundamentals & CS concepts",
    accentColor: "#22C55E",
  },
];
