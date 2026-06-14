Component({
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
      value: "抽奖结果"
    },
    message: {
      type: String,
      value: "兑换码已存放至“我的奖品”中\n请前往[兑奖处]兑换。"
    },
    prizeName: {
      type: String,
      value: "“无畏契约全国大赛 X Zynoo”联名磁轴键盘+鼠标垫+收纳包套装"
    },
    closeOnMask: {
      type: Boolean,
      value: true
    }
  },

  data: {
    mounted: false,
    maskClass: "",
    panelClass: "",
    keyboardKeys: Array.from({ length: 24 }, (_, index) => index)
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
      if (this.data.mounted && this.data.panelClass === "lottery-result-modal__panel--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        panelClass: ""
      });

      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "lottery-result-modal__mask--enter",
          panelClass: "lottery-result-modal__panel--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "lottery-result-modal__mask--leave",
        panelClass: "lottery-result-modal__panel--leave"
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
      // 阻止内容区点击冒泡到遮罩，避免查看中奖信息时误关闭。
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
