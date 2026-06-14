Component({
  properties: {
    visible: {
      type: Boolean,
      value: false,
      observer(show) {
        show ? this.enter() : this.leave();
      }
    },
    text: {
      type: String,
      value: "Loading..."
    }
  },

  data: {
    mounted: false,
    maskClass: "",
    loaderClass: ""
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
      if (this.data.mounted && this.data.loaderClass === "lottery-loading-modal__loader--enter") return;

      this.setData({
        mounted: true,
        maskClass: "",
        loaderClass: ""
      });

      // 延迟一帧后再挂载动效类，确保小程序可以触发 transition。
      this._enterTimer = setTimeout(() => {
        this.setData({
          maskClass: "lottery-loading-modal__mask--enter",
          loaderClass: "lottery-loading-modal__loader--enter"
        });
      }, 20);
    },

    leave() {
      if (!this.data.mounted) return;

      clearTimeout(this._enterTimer);
      clearTimeout(this._leaveTimer);

      this.setData({
        maskClass: "lottery-loading-modal__mask--leave",
        loaderClass: "lottery-loading-modal__loader--leave"
      });

      this._leaveTimer = setTimeout(() => {
        this.setData({
          mounted: false,
          maskClass: "",
          loaderClass: ""
        });
      }, 220);
    }
  }
});
