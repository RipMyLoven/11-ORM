using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using _11_ORM.Data;
using _11_ORM.Models;

namespace _11_ORM.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AsukohtController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AsukohtController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Asukoht
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Asukoht>>> GetAsukohas()
        {
            return await _context.Asukohas.ToListAsync();
        }

        // GET: api/Asukoht/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Asukoht>> GetAsukoht(int id)
        {
            var asukoht = await _context.Asukohas.FindAsync(id);

            if (asukoht == null)
            {
                return NotFound();
            }

            return asukoht;
        }

        // PUT: api/Asukoht/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutAsukoht(int id, Asukoht asukoht)
        {
            if (id != asukoht.Id)
            {
                return BadRequest();
            }

            _context.Entry(asukoht).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!AsukohtExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Asukoht
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Asukoht>> PostAsukoht(Asukoht asukoht)
        {
            _context.Asukohas.Add(asukoht);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetAsukoht", new { id = asukoht.Id }, asukoht);
        }

        // DELETE: api/Asukoht/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsukoht(int id)
        {
            var asukoht = await _context.Asukohas.FindAsync(id);
            if (asukoht == null)
            {
                return NotFound();
            }

            _context.Asukohas.Remove(asukoht);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool AsukohtExists(int id)
        {
            return _context.Asukohas.Any(e => e.Id == id);
        }
    }
}
