const TASK_STATUS = {
  claimed: "claimed",
  available: "available",
  ready: "ready"
};

Page({
  data: {
    activeFilter: "all",
    summary: [
      { value: 3, label: "已完成", highlight: true },
      { value: 4, label: "待挑战" },
      { value: 320, label: "累计积分" }
    ],
    filters: [
      { key: "all", text: "全部任务", count: 7 },
      { key: "main", text: "主线任务", count: 5 },
      { key: "branch", text: "支线任务", count: 2 },
      { key: "done", text: "已完成任务", count: 3 }
    ],
    tasks: [
      {
        id: "a1",
        code: "A1",
        title: "特工雕像 & 气膜打卡",
        desc: "于 Jett/Phoenix 雕塑合影上传",
        type: "main",
        typeText: "主线",
        points: "+180PT",
        area: "A 区",
        status: TASK_STATUS.claimed,
        statusText: "已领取",
        progressText: "2026/7/4 10:24 已上传",
        accent: "lime",
        stamped: true
      },
      {
        id: "a2",
        code: "A2",
        title: "瓦友社毕业摊位",
        desc: "领取专属毕业徽章+写下告白",
        type: "main",
        typeText: "主线",
        points: "+180PT",
        area: "A 区",
        status: TASK_STATUS.available,
        statusText: "领取",
        progressText: "已领取毕业徽章 +1",
        accent: "lime",
        stamped: true
      },
      {
        id: "b1",
        code: "B1",
        title: "赞助商展位",
        desc: "8 家品牌任选 3 家完成挑战",
        type: "branch",
        typeText: "支线",
        points: "+180PT",
        area: "B 区",
        status: TASK_STATUS.ready,
        statusText: "打卡",
        progressText: "3/3 进度",
        accent: "blue"
      },
      {
        id: "d1",
        code: "D1",
        title: "KOL & Coser 见面会",
        desc: "参与任意一场获取联动徽章",
        type: "branch",
        typeText: "支线",
        points: "+180PT",
        area: "B 区舞台",
        status: TASK_STATUS.ready,
        statusText: "打卡",
        progressText: "等待现场核验",
        accent: "blue"
      }
    ],
    tabs: [
      { key: "map", text: "地图", icon: "▰" },
      { key: "checkin", text: "打卡", icon: "▱", active: true },
      { key: "prize", text: "奖品", icon: "✦" },
      { key: "meet", text: "见面会", icon: "◇" },
      { key: "album", text: "云相册", icon: "▣" }
    ]
  },

  onLoad() {
    this.syncVisibleTasks();
  },

  // 筛选只更新展示列表，保留原始任务数据，便于后续接接口分页。
  handleFilterTap(event) {
    const { key } = event.currentTarget.dataset;

    this.setData({ activeFilter: key }, () => {
      this.syncVisibleTasks();
    });
  },

  handleTaskTap(event) {
    const { id } = event.currentTarget.dataset;
    const task = this.data.tasks.find((item) => item.id === id);

    wx.showToast({
      title: task ? task.statusText : "任务处理中",
      icon: "none"
    });
  },

  handleTabTap(event) {
    const { key } = event.currentTarget.dataset;

    if (key === "map") {
      wx.redirectTo({
        url: "/packageActivity/pages/map/index"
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

    if (key !== "checkin") {
      wx.showToast({
        title: "页面建设中",
        icon: "none"
      });
    }
  },

  syncVisibleTasks() {
    this.setData({
      visibleTasks: this.getVisibleTasks()
    });
  },

  getVisibleTasks() {
    const { activeFilter, tasks } = this.data;

    if (activeFilter === "all") return tasks;
    if (activeFilter === "done") return tasks.filter((task) => task.stamped);

    return tasks.filter((task) => task.type === activeFilter);
  }
});
