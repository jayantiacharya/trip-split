interface Homestay {
      readonly name: string;
      nights: number;
      host?: string;
    }

    const ghandruk: Homestay = { name: "Ghandruk", nights: 2 };
    const sirubari: Homestay = { name: "Sirubari", nights: 1, host: "Hari" };
    console.log(ghandruk.host, sirubari.host);
    console.log(ghandruk.name);