const DEFAULT_RULES = [
  "每人每天最多获取两次见面会资格。",
  "当日首次资格，可通过完成打卡任务获取。",
  "第二次资格，可通过打卡全部六个互动装置获取。",
  "见面会资格只限本人使用，如若发现倒卖情况，将直接全程禁止，交易双方小程序准入。",
  "见面会嘉宾及见面会资格每日刷新，即参加与第一次见面会后，第二日同样条件可继续获取当日两次资格。"
];

Component({
  options: {
    multipleSlots: true
  },

  properties: {
    visible: {
      type: Boolean,
      value: false,
      observer(show) {
        show ? this.enter() : this.leave();
      }
    },
    title: {
      type: String,
      value: "见面会资格-获取规则"
    },
    rules: {
      type: Array,
      value: DEFAULT_RULES
    },
    closeOnMask: {
      type: Boolean,
      value: true
    }
  },

  data: {
    mounted: false,
    maskClass: "",
    panelClass: ""
  },

  lifetimes: {
    attached() {
      if (this.properties.visible) {
        this.enter();
      }
    },

    detached() {
      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);
    }
  },

  methods: {
    enter() {
      if (this.data.mounted && this.data.panelClass === "meet-rule-modal__panel--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        panelClass: ""
      });

      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "meet-rule-modal__mask--enter",
          panelClass: "meet-rule-modal__panel--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "meet-rule-modal__mask--leave",
        panelClass: "meet-rule-modal__panel--leave"
      });

      this._leaveTimer = setTimeout(() => {
        this.setData({
          mounted: false,
          maskClass: "",
          panelClass: ""
        });
      }, 240);
    },

    handleMaskTap() {
      if (this.properties.closeOnMask) {
        this.requestClose();
      }
    },

    handlePanelTap() {
      // 阻止点击内容区时冒泡到遮罩，避免用户阅读规则时误关弹窗。
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
