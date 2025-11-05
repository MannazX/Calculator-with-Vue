const app = Vue.createApp({
    data() {
        return {
            intro : "Calculator made using Vue.js",
            result : 0
        }
    },
    methods: {
        assignSum() {
            this.result = parseInt(this.number1) + parseInt(this.number2)
        }
    },
    computed: {
        
    }
});