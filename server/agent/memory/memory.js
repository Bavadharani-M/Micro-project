class Memory {

    constructor() {
        this.files = [];
    }

    save(files) {
        this.files = files;
    }

    getFiles() {
        return this.files;
    }

    clear() {
        this.files = [];
    }
}

export default new Memory();