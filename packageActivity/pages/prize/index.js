Page({
  data: {
    drawCount: "X",
    showLotteryResultModal: false,
    showMyPrizeModal: false,
    keyboardKeys: Array.from({ length: 16 }, (_, index) => index),
    featuredPrize: {
      name: "“无畏契约全国大赛 X Zynoo”联名磁轴键盘+鼠标垫+收纳包套装",
      badge: "限定套装"
    },
    prizes: [
      {
        id: "voice",
        name: "无畏契约趣味发声玩具",
        desc: "随机一款",
        type: "keychain",
        colors: ["#f9f0dd", "#c9f5f3", "#ef79c7", "#ff9cc1"]
      },
      {
        id: "card",
        name: "无畏契约卡套",
        desc: "随机一款",
        type: "card",
        colors: ["#1b1b1f", "#d83f4e", "#7547ff", "#2bbaf0"]
      },
      {
        id: "charm",
        name: "无畏契约定制钥匙扣",
        desc: "随机一款",
        type: "charms",
        colors: ["#f2f2f0", "#b8d7ff", "#fff3a6", "#e7eef8"]
      },
      {
        id: "hair",
        name: "无畏契约电话线发圈",
        desc: "随机一款",
        type: "rings",
        colors: ["#dfff43", "#9ef2ce", "#ff70ca", "#d9bdff"]
      },
      {
        id: "sticker",
        name: "无畏契约果冻贴纸",
        desc: "随机一款",
        type: "stickers",
        colors: ["#ffffff", "#f4dfb4", "#a7d5ff", "#ffc2df"]
      }
    ],
    tabs: [
      { key: "map", text: "地图", icon: "▰" },
      { key: "checkin", text: "打卡", icon: "▱" },
      { key: "prize", text: "奖品", icon: "✦", active: true },
      { key: "meet", text: "见面会", icon: "◇" },
      { key: "album", text: "云相册", icon: "▣" }
    ]
  },

  // 抽奖动作先打开本地结果弹窗，后续接入接口后可在这里替换为真实中奖数据。
  handleDraw() {
    this.setData({
      showLotteryResultModal: true
    });
  },

  closeLotteryResultModal() {
    this.setData({
      showLotteryResultModal: false
    });
  },

  handleMyPrize() {
    this.setData({
      showMyPrizeModal: true
    });
  },

  closeMyPrizeModal() {
    this.setData({
      showMyPrizeModal: false
    });
  },

  handleTabTap(event) {
    const { key } = event.currentTarget.dataset;
    const routes = {
      map: "/packageActivity/pages/map/index",
      checkin: "/packageActivity/pages/checkin/index",
      meet: "/packageActivity/pages/meet/index"
    };

    if (routes[key]) {
      wx.redirectTo({
        url: routes[key]
      });
      return;
    }

    if (key !== "prize") {
      wx.showToast({
        title: "页面建设中",
        icon: "none"
      });
    }
  }
});
