Page({
  data: {
    progress: {
      current: 3,
      total: 7,
      percent: 42.86,
      points: 320,
      nextPoints: 18,
      day: "DAY 2/3",
      players: "12,486",
      weather: "35°C  晴"
    },
    venues: [
      {
        id: "w1",
        name: "瓦赛传送门",
        desc: "互动签到、领取限定护照",
        status: "done",
        placement: "right",
        top: 124,
        left: 356,
        imageTone: "gold"
      },
      {
        id: "w2",
        name: "瓦赛打卡点",
        desc: "完成城市打卡挑战",
        status: "done",
        placement: "left",
        top: 278,
        left: 28,
        imageTone: "red"
      },
      {
        id: "w3",
        name: "赋能装备仓",
        desc: "抽取联名装备包",
        status: "todo",
        placement: "right",
        top: 428,
        left: 366,
        imageTone: "cyan"
      },
      {
        id: "w4",
        name: "小红书瓦合节",
        desc: "台下任务、解锁城市补给",
        status: "todo",
        placement: "left",
        top: 582,
        left: 30,
        imageTone: "green"
      },
      {
        id: "w5",
        name: "瓦友超级假期·派对舞台",
        desc: "白天舞台挑战、夜上DJ舞会",
        status: "todo",
        placement: "right",
        top: 736,
        left: 360,
        imageTone: "violet"
      }
    ],
    tabs: [
      { key: "map", text: "地图", icon: "▰", active: true },
      { key: "checkin", text: "打卡", icon: "▱" },
      { key: "prize", text: "奖品", icon: "✦" },
      { key: "meet", text: "见面会", icon: "◇" },
      { key: "album", text: "云相册", icon: "▣" }
    ]
  },

  // 保留节点点击入口，后续可接入扫码、定位或任务详情。
  handleVenueTap(event) {
    const { id } = event.currentTarget.dataset;

    wx.showToast({
      title: `打开 ${id}`,
      icon: "none"
    });
  },

  // 原生 tabbar 未放入子包，这里用设计稿里的自定义底栏承载跳转。
  handleTabTap(event) {
    const { key } = event.currentTarget.dataset;

    if (key === "checkin") {
      wx.redirectTo({
        url: "/packageActivity/pages/checkin/index"
      });
      return;
    }

    if (key === "prize") {
      wx.redirectTo({
        url: "/packageActivity/pages/prize/index"
      });
      return;
    }

    if (key === "meet") {
      wx.redirectTo({
        url: "/packageActivity/pages/meet/index"
      });
      return;
    }

    if (key !== "map") {
      wx.showToast({
        title: "页面建设中",
        icon: "none"
      });
    }
  }
});
