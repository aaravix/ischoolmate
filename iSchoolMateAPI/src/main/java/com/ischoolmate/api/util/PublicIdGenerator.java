package com.ischoolmate.api.util;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.concurrent.ThreadLocalRandom;

public final class PublicIdGenerator {

    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("yyMMdd");

    private PublicIdGenerator() {
    }

    public static String generate(LocalDate date) {
        int randomNumber = ThreadLocalRandom.current().nextInt(10000);
        return date.format(DATE_FORMAT) + String.format("%04d", randomNumber);
    }

    public static String generate() {
        return generate(LocalDate.now());
    }
}
