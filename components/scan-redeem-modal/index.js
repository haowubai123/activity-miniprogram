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
      value: "扫码兑奖核销"
    },
    buttonText: {
      type: String,
      value: "扫码核销"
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
    floatMarks: Array.from({ length: 8 }, (_, index) => index)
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
      if (this.data.mounted && this.data.panelClass === "scan-redeem-modal__panel--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        panelClass: ""
      });

      // 延迟一帧后再挂载动效类，确保小程序可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "scan-redeem-modal__mask--enter",
          panelClass: "scan-redeem-modal__panel--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "scan-redeem-modal__mask--leave",
        panelClass: "scan-redeem-modal__panel--leave"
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
      // 阻止弹窗内容点击冒泡到遮罩，避免操作扫码按钮时误关闭。
    },

    handleScanTap() {
      this.triggerEvent("scan");
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
