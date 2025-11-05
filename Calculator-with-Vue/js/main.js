const app = Vue.createApp({
    data() {
        return {
            intro : "Calculator made using Vue.js",
            result : 0
        }
    },
    methods: {
        assignSum() {
            this.result = parseInt(this.num1) + parseInt(this.num2)
        }
    },
    computed: {
        
    }
});