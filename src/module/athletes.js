const Athletes = [
    {
        name: "Novak Djokovic",
        image: "ND.avif",
        rank: "1", 
        title: "24",
        profile: {
            height: "1.88 m",
            hand: "Right-handed",
            country: "Serbia",
        }
    },
    {
        name: "Rafael Nadal",
        image: "RN.avif",
        rank: "2", 
        title: "22",
        profile: {
            height: "1.85 m",
            hand: "Left-handed",
            country: "Spain",
        }
    },
    {
        name: "Roger Federer",
        image: "RF.avif",
        rank: "3", 
        title: "20",
        profile: {
            height: "1.85 m",
            hand: "Right-handed",
            country: "Switzerland",
        }
    },
    {
        name: "Pete Sampras",
        image: "PS.jpeg",
        rank: "4", 
        title: "14",
        profile: {
            height: "1.85 m",
            hand: "Right-handed",
            country: "United States",
        }
    },
    {
        name: "Roy Emerson",
        image: "RE.jpeg",
        rank: "5", 
        title: "12",
        profile: {
            height: "1.83 m",
            hand: "Right-handed",
            country: "Australia",
        }
    },
    {
        name: "Rod Laver",
        image: "RL.avif",
        rank: "6", 
        title: "11",
        profile: {
            height: "1.73 m",
            hand: "Left-handed",
            country: "Australia",
        }
    },
    {
        name: "Bjorn Borg",
        image: "BB.avif",
        rank: "7", 
        title: "11",
        profile: {
            height: "1.80 m",
            hand: "Right-handed",
            country: "Sweden",
        }
    },
    {
        name: "Bill Tilden",
        image: "BT.avif",
        rank: "8", 
        title: "10",
        profile: {
            height: "1.88 m",
            hand: "Right-handed",
            country: "United States",
        }
    }
];
const getAll = () => {
    return structuredClone(Athletes);
}
export {
    getAll
}