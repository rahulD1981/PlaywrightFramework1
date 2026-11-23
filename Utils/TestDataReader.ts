
export class TestDataReader {

    readJsonData(fileName: string) {
        const dataset = require(`../TestData/${fileName}.json`);
        return dataset;
    }

}
