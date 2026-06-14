const qrPattern = [
  "111111100111111",
  "100000100100001",
  "101110101101101",
  "101110100100101",
  "101110101111101",
  "100000100000001",
  "111111101010101",
  "000000000111000",
  "110101111001011",
  "010011001111010",
  "111010110100111",
  "001111011010100",
  "101000111111101",
  "100010001001001",
  "111111101101111"
];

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
      value: "我的奖品"
    },
    prizeName: {
      type: String,
      value: "“无畏契约全国大赛 X Zynoo”联名磁轴键盘+鼠标垫+收纳包套装"
    },
    exchangeCode: {
      type: String,
      value: "WWSZ-2026-VAL"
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
    keyboardKeys: Array.from({ length: 20 }, (_, index) => index),
    qrRows: qrPattern.map((row, rowIndex) => ({
      id: rowIndex,
      cells: row.split("").map((cell, cellIndex) => ({
        id: cellIndex,
        active: cell === "1"
      }))
    }))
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
      if (this.data.mounted && this.data.panelClass === "my-prize-modal__panel--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        panelClass: ""
      });

      // 延迟一帧后再挂载动效类，确保小程序可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "my-prize-modal__mask--enter",
          panelClass: "my-prize-modal__panel--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "my-prize-modal__mask--leave",
        panelClass: "my-prize-modal__panel--leave"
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
      // 阻止内容区点击冒泡到遮罩，避免查看二维码时误关闭。
    },

    handlePrizeTap() {
      this.triggerEvent("prizetap", {
        prizeName: this.properties.prizeName,
        exchangeCode: this.properties.exchangeCode
      });
    },

    requestClose() {
      this.triggerEvent("close");
    }
  }
});
