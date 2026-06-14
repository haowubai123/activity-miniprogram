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
      value: "兑奖核销"
    },
    buttonText: {
      type: String,
      value: "立即核销"
    },
    fields: {
      type: Array,
      value: [
        { label: "兑奖码", value: "WWSZ-2026-VAL" },
        { label: "中奖用户", value: "无畏玩家 150****2523" },
        { label: "奖品名称", value: "联名磁轴键盘+鼠标垫+收纳包套装" },
        { label: "核销状态", value: "待核销" },
        { label: "核销地点", value: "长沙活动兑奖处" },
        { label: "核销时间", value: "现场工作人员确认" }
      ]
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
      if (this.data.mounted && this.data.panelClass === "prize-redeem-modal__panel--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        panelClass: ""
      });

      // 延迟一帧后再挂载动效类，确保小程序可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "prize-redeem-modal__mask--enter",
          panelClass: "prize-redeem-modal__panel--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "prize-redeem-modal__mask--leave",
        panelClass: "prize-redeem-modal__panel--leave"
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
      // 阻止内容区点击冒泡到遮罩，避免核对信息时误关闭。
    },

    handleConfirmTap() {
      this.triggerEvent("confirm", {
        fields: this.properties.fields
      });
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
