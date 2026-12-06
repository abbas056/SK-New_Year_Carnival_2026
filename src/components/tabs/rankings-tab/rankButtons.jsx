import { wishLevelSelected, wishLevelUnselected } from "../../../utils/images";

const RankButtons = ({ selectedRank, handleSelectRank, isTalent }) => {
  const levels = [
    {
      id: 1,
      rank: "1st",
    },
    {
      id: 2,
      rank: "2nd",
    },
    {
      id: 3,
      rank: "3rd",
    },
    {
      id: 4,
      rank: "4th",
    },
    {
      id: 5,
      rank: "5th",
    },
  ];

  return (
    <div
      className={`flex items-center justify-center ${isTalent ? "-mt-[18vw]" : "-mt-3"}`}
    >
      {levels.map((rank, index) => (
        <button
          onClick={() => handleSelectRank(rank.rank)}
          key={index}
          className={`flex items-center justify-center px-2 py-1.5 f-sourceSerifPro text-[3.2vw] ${selectedRank === rank.rank ? "text-[#b70e0d]" : "text-[#3d4779]"}`}
          style={{
            backgroundImage: `url("${selectedRank === rank.rank ? wishLevelSelected : wishLevelUnselected}")`,
            width: "15vw",
            height: "auto",
            backgroundSize: "100% 100%",
          }}
        >
          <span>{rank.rank}</span>
        </button>
      ))}
    </div>
  );
};

export default RankButtons;
