Page({
  data: {
    showRuleModal: false,
    date: "06/11",
    titleLines: ["全国大赛", "我本没想酱味大鸡"],
    qualification: "已集齐 xx/10 个印章，可去 [xxx位置] 换取见面会资格",
    guests: [
      { id: "guest-1", name: "熊饼椰子", role: "KOL", side: "left" },
      { id: "guest-2", name: "无敌小西", role: "COSER", side: "center" },
      { id: "guest-3", name: "山神", role: "KOL", side: "right" }
    ],
    tabs: [
      { key: "map", text: "地图", icon: "▰" },
      { key: "checkin", text: "打卡", icon: "▱" },
      { key: "prize", text: "奖品", icon: "✦" },
      { key: "meet", text: "见面会", icon: "◇", active: true },
      { key: "album", text: "云相册", icon: "▣" }
    ]
  },

  // 日程和规则在蓝湖中是独立画板，先预留入口，后续可拆成子页面。
  handleScheduleTap() {
    wx.navigateTo({
      url: "/packageActivity/pages/meet-schedule/index"
    });
  },

  handleRuleTap() {
    this.setData({
      showRuleModal: true
    });
  },

  closeRuleModal() {
    this.setData({
      showRuleModal: false
    });
  },

  handleTabTap(event) {
    const { key } = event.currentTarget.dataset;
    const routes = {
      map: "/packageActivity/pages/map/index",
      checkin: "/packageActivity/pages/checkin/index",
      prize: "/packageActivity/pages/prize/index"
    };

    if (routes[key]) {
      wx.redirectTo({
        url: routes[key]
      });
      return;
    }

    if (key !== "meet") {
      wx.showToast({
        title: "页面建设中",
        icon: "none"
      });
    }
  }
});
