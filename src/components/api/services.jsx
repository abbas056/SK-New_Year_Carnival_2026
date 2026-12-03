import React, { createContext, useState, useEffect } from "react";
import { baserUrl } from "../../baserUrl";
import axios from "axios";
import { geteventInfo } from "../../js/helpers";

const defaultApiValue = {
  isLoading: false,
  setIsLoading: () => {},
  refreshApi: () => {},
  userInfo: undefined,
  userId: 0,
  userToken: undefined,
};

const ApiContext = createContext(defaultApiValue);

function EventProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [userSendOverall, setUserSendOverall] = useState([]);
  const [talentGetOverall, setTalentGetOverall] = useState([]);
  const [sleighTodayRanking, setSleighTodayRanking] = useState([]);
  const [sleighPreviousDayRanking, setSleighPreviousDayRanking] = useState([]);
  const [winnerRankInfo, setWinnerRankInfo] = useState([]);
  const [disable, setDisable] = useState(false);
  const [user, setUser] = useState({
    id: 0,
    uid: 0,
    token: undefined,
  });
  const refreshApi = () => {
    setRefresh(!refresh);
  };
  let env = 1;
  const isLive = false;
  const cd = new Date();
  const pd = new Date(cd);
  pd.setDate(cd.getDate() - 1);
  const formatDate = (date) => {
    const year = date.getUTCFullYear();
    const month = (date.getUTCMonth() + 1).toString().padStart(2, "0");
    const day = date.getUTCDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  const CurrentDate = formatDate(cd);
  const PreviousDate = formatDate(pd);

  useEffect(() => {
    try {
      window.phone.getUserInfo(function (userInfo) {
        setUser({
          uid: userInfo.userId > 0 ? userInfo.userId : 0,
          token: userInfo.token !== "" ? userInfo.token : null,
        });
      });
    } catch (_error) {
      setUser({
        uid: 596492375,
        token: "A1B16B673BA02F4BACB01584CBED03A50B",
      });

      console.error("Can't get userInfo by window.phone.getUserInfo");
    }
  }, []);

  useEffect(() => {
    setIsLoading(true);
    if (env === 0) {
      setUserInfo(geteventInfo());
      setIsLoading(false);
      return;
    }
    if (user.uid <= 0) return;

    axios
      .get(
        `${baserUrl}api/activity/v2/newYearCarnival/info?userId=${user.uid}&actorId=${user.uid}`,
      )
      .then((response) => {
        setUserInfo(response.data);
      })
      .catch((error) => {
        console.error("Error fetching user info:", error);
        setUserInfo(geteventInfo());
      })
      .finally(() => setIsLoading(false));
  }, [user, refresh, env]);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `${baserUrl}api/activity/eidF/getLeaderboardInfoV3?eventDesc=20261216_newYearCarnival&rankIndex=1&pageNum=1&pageSize=20&myUserId=${user.uid}`,
      )
      .then((response) => {
        setUserSendOverall(response.data);
        setIsLoading(false);
      })
      .catch((err) => console.log(err));
  }, [refresh, user.uid]);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `${baserUrl}api/activity/eidF/getLeaderboardInfoV3?eventDesc=20261216_newYearCarnival&rankIndex=2&pageNum=1&pageSize=20&myUserId=${user.uid}`,
      )
      .then((response) => {
        setTalentGetOverall(response.data);
        setIsLoading(false);
      })
      .catch((err) => console.log(err));
  }, [refresh, user.uid]);
  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `${baserUrl}api/activity/eidF/getLeaderboardInfoV3?eventDesc=20261216_newYearCarnival&rankIndex=3&pageNum=1&pageSize=20&dayIndex=${PreviousDate}&myUserId=${user.uid}`,
      )
      .then((response) => {
        setSleighPreviousDayRanking(response.data);
        setIsLoading(false);
      })
      .catch((err) => console.log(err));
  }, [refresh, user.uid, PreviousDate]);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `${baserUrl}api/activity/eidF/getLeaderboardInfoV3?eventDesc=20261216_newYearCarnival&rankIndex=3&pageNum=1&pageSize=20&dayIndex=${CurrentDate}&myUserId=${user.uid}`,
      )
      .then((response) => {
        setSleighTodayRanking(response.data);
        setIsLoading(false);
      })
      .catch((err) => console.log(err));
  }, [refresh, user.uid, CurrentDate]);

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(
        `${baserUrl}api/activity/eidF/getWinnerRankInfo?eventDesc=20261216_newYearCarnival&rankIndex=100&pageNum=1&pageSize=20`,
      )
      .then((response) => {
        setWinnerRankInfo(response.data);
        setIsLoading(false);
      })
      .catch((err) => console.log(err));
  }, [refresh]);
  return (
    <ApiContext.Provider
      value={{
        isLive,
        isLoading,
        setIsLoading,
        refreshApi,
        userInfo: userInfo?.data,
        userId: user.uid,
        userToken: user.token,
        userSendOverall: userSendOverall?.data,
        talentGetOverall: talentGetOverall?.data,
        sleighTodayRanking: sleighTodayRanking?.data,
        sleighPreviousDayRanking: sleighPreviousDayRanking?.data,
        winnerRankInfo: winnerRankInfo?.data,
        disable,
        setDisable,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
}

export { ApiContext, EventProvider };
