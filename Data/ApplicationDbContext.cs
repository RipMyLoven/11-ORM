using _11_ORM.Models;
using Microsoft.EntityFrameworkCore;

namespace _11_ORM.Data
{
    public class ApplicationDbContext : DbContext
    {
        public DbSet<Article> Articles { get; set; }
        public DbSet<Arve> Arves { get; set; }
        public DbSet<Asukoht> Asukohas {  get; set; }
        public DbSet<Kontaktandmed> Kontaktandmeds { get; set; }
        public DbSet<Maksestaatus> Maksestaatus { get; set; }
        public DbSet<Seade> Seades { get; set; }
        public DbSet<Tarbija> Tarbijas { get; set; }

        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {

        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Arve>(entity =>
            {
                entity.Property(e => e.Summa).HasPrecision(18, 2);
                entity.Property(e => e.TarbimiseKogus).HasPrecision(18, 2);
            });

            modelBuilder.Entity<Maksestaatus>(entity => 
            { 
                entity.Property(e => e.MakstudSumma).HasPrecision(18, 2);
            });

            modelBuilder.Entity<Seade>(entity =>
            {
                entity.Property(e => e.Jaakmaksumus).HasPrecision(18, 2);
                entity.Property(e => e.Soetusmaksumus).HasPrecision(18, 2);
            });
        }
    }
}
